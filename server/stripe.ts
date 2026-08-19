import Stripe from 'stripe';
import type { Request, Response } from 'express';
import { appendStripeEvent } from './mail-routes.js';
import { sendMail } from './mailer.js';
import { purchaseFormationHtml, purchaseFormationSubject } from './emails/purchase-formation.html.js';
import { subscriptionHtml, subscriptionSubject } from './emails/subscription.html.js';

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('STRIPE_SECRET_KEY is not configured');
  return new Stripe(key);
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

const origin = process.env.APP_ORIGIN || 'http://localhost:5000';

export const createCheckoutSession = async (req: Request, res: Response) => {
  try {
    const stripe = getStripe();
    const { priceId, mode, formationId, pass24h, articleSlug } = req.body as {
      priceId?: string;
      mode?: string;
      formationId?: string;
      pass24h?: boolean;
      articleSlug?: string;
    };

    if (!priceId) {
      res.status(400).json({ error: 'priceId is required' });
      return;
    }

    const sessionMode = (mode as 'subscription' | 'payment') || 'subscription';
    
    let successUrl = `${origin}/success?session_id={CHECKOUT_SESSION_ID}`;
    if (formationId) {
      successUrl += `&formation=${encodeURIComponent(formationId)}`;
    }
    if (pass24h) {
      successUrl += `&pass24h=true`;
      if (articleSlug) {
        successUrl += `&article=${encodeURIComponent(articleSlug)}`;
      }
    }

    const metadata: Record<string, string> = {};
    if (formationId) metadata.formationId = formationId;
    if (pass24h) metadata.type = 'pass24h';
    if (articleSlug) metadata.articleSlug = articleSlug;

    const session = await stripe.checkout.sessions.create({
      mode: sessionMode,
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: `${origin}/cancel`,
      allow_promotion_codes: true,
      metadata,
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    console.error('[stripe] createCheckoutSession error:', message);
    res.status(500).json({ error: message });
  }
};

export const createPortalSession = async (req: Request, res: Response) => {
  try {
    const stripe = getStripe();
    const { customerId } = req.body as { customerId?: string };

    if (!customerId) {
      res.status(400).json({ error: 'customerId is required' });
      return;
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${origin}/dashboard`,
    });

    res.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    console.error('[stripe] createPortalSession error:', message);
    res.status(500).json({ error: message });
  }
};

export const getSubscription = async (req: Request, res: Response) => {
  try {
    const stripe = getStripe();
    const sessionId = req.query.session_id as string;

    if (!sessionId) {
      res.status(400).json({ error: 'session_id query param is required' });
      return;
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // One-time payment
    if (session.mode === 'payment') {
      res.json({
        status: session.payment_status,
        paymentType: 'one-time' as const,
        customerId:
          typeof session.customer === 'string' ? session.customer : '',
        formationId: session.metadata?.formationId || null,
        priceId: session.line_items?.data[0]?.price.id || null,
        subscription: null,
      });
      return;
    }

    // Subscription
    if (!session.customer || !session.subscription) {
      res.json({
        status: session.payment_status,
        paymentType: 'subscription' as const,
        subscription: null,
      });
      return;
    }

    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string,
    );

    res.json({
      status: session.payment_status,
      paymentType: 'subscription' as const,
      customerId:
        typeof session.customer === 'string' ? session.customer : '',
      subscription: {
        id: subscription.id,
        status: subscription.status,
        currentPeriodEnd: subscription.current_period_end,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        priceId: subscription.items.data[0]?.price.id,
        interval: subscription.items.data[0]?.price.recurring?.interval,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    console.error('[stripe] getSubscription error:', message);
    res.status(500).json({ error: message });
  }
};

export const handleWebhook = async (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('[stripe] STRIPE_WEBHOOK_SECRET is not configured');
    res.status(500).json({ error: 'Webhook secret not configured' });
    return;
  }

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[stripe] Webhook signature verification failed:', message);
    res.status(400).json({ error: `Webhook Error: ${message}` });
    return;
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log(
        `[stripe] checkout.session.completed: ${session.id}, customer: ${session.customer}`,
      );
      appendStripeEvent({ type: event.type, sessionId: session.id, customer: session.customer });

      const customerEmail = session.customer_details?.email || session.customer_email || '';
      const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';

      if (session.mode === 'payment' && customerEmail) {
        const meta = session.metadata || {};
        const formationName = meta.formationId || 'Formation ProRisk';
        sendMail(customerEmail, purchaseFormationSubject(formationName), purchaseFormationHtml({
          formationName,
          thematic: meta.thematic || '',
          level: meta.level || '',
          duration: meta.duration || '',
          price: meta.price || '',
          startDate: new Date().toLocaleDateString('fr-FR'),
          endDate: meta.accessDays ? new Date(Date.now() + parseInt(meta.accessDays) * 86400000).toLocaleDateString('fr-FR') : '',
          formationUrl: `${baseUrl}/formations`,
        })).catch((err) => console.error('[stripe] purchase email error:', err));
      }

      if (session.mode === 'subscription' && customerEmail) {
        const isAnnual = session.metadata?.priceId === process.env.STRIPE_PRICE_ANNUAL_ID;
        const plan = isAnnual ? 'Annuel 290€/an' : 'Mensuel 29€/mois';
        const amount = isAnnual ? '290 €' : '29 €';
        sendMail(customerEmail, subscriptionSubject, subscriptionHtml({
          plan,
          amount,
          startDate: new Date().toLocaleDateString('fr-FR'),
          nextRenewalDate: '',
          accountUrl: `${baseUrl}/dashboard`,
        })).catch((err) => console.error('[stripe] subscription email error:', err));
      }
      break;
    }
    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(
        `[stripe] subscription.updated: ${subscription.id}, status: ${subscription.status}`,
      );
      appendStripeEvent({ type: event.type, subscriptionId: subscription.id, status: subscription.status });
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(
        `[stripe] subscription.deleted: ${subscription.id}`,
      );
      appendStripeEvent({ type: event.type, subscriptionId: subscription.id });
      break;
    }
    default:
      console.log(`[stripe] unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
};
