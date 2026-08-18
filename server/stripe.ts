import Stripe from 'stripe';
import type { Request, Response } from 'express';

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
    const { priceId, mode } = req.body as { priceId?: string; mode?: string };

    if (!priceId) {
      res.status(400).json({ error: 'priceId is required' });
      return;
    }

    const session = await stripe.checkout.sessions.create({
      mode: (mode as 'subscription' | 'payment') || 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      allow_promotion_codes: true,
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

    if (!session.customer || !session.subscription) {
      res.json({ status: session.payment_status, subscription: null });
      return;
    }

    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string,
    );

    res.json({
      status: session.payment_status,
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
      break;
    }
    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(
        `[stripe] subscription.updated: ${subscription.id}, status: ${subscription.status}`,
      );
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(
        `[stripe] subscription.deleted: ${subscription.id}`,
      );
      break;
    }
    default:
      console.log(`[stripe] unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
};
