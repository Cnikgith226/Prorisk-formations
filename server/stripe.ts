import Stripe from 'stripe';
import type { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { appendStripeEvent } from './mail-routes.js';
import { sendMail } from './mailer.js';
import { purchaseFormationHtml, purchaseFormationSubject } from './emails/purchase-formation.html.js';
import { subscriptionHtml, subscriptionSubject } from './emails/subscription.html.js';
import { query, queryOne } from './db.js';
import { verifyToken, AuthRequest } from './middleware/auth.js';

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('STRIPE_SECRET_KEY is not configured');
  return new Stripe(key);
}

const origin = process.env.APP_ORIGIN || 'http://localhost:5000';

export const createCheckoutSession = async (req: AuthRequest, res: Response) => {
  try {
    const stripe = getStripe();
    const { priceId, mode, formationId, pass24h, articleSlug, thematic, level, duration, price, accessDays } = req.body as {
      priceId?: string;
      mode?: string;
      formationId?: string;
      pass24h?: boolean;
      articleSlug?: string;
      thematic?: string;
      level?: string;
      duration?: string;
      price?: string;
      accessDays?: string;
    };

    // Require authentication
    if (!req.userId) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    if (!priceId) {
      res.status(400).json({ error: 'priceId is required' });
      return;
    }

    // Determine purchase type and item_key
    let type: 'formation' | 'subscription' | 'pass24h' = 'subscription';
    let itemKey = priceId;
    if (pass24h) {
      type = 'pass24h';
      itemKey = 'pass24h';
    } else if (formationId) {
      type = 'formation';
      itemKey = formationId;
    }

    // Build metadata with user_id
    const metadata: Record<string, string> = {
      user_id: req.userId,
      type,
      item_key: itemKey,
    };
    if (formationId) metadata.formationId = formationId;
    if (thematic) metadata.thematic = thematic;
    if (level) metadata.level = level;
    if (duration) metadata.duration = duration;
    if (price) metadata.price = price;
    if (accessDays) metadata.accessDays = accessDays;
    if (pass24h) metadata.type = 'pass24h';
    if (articleSlug) metadata.articleSlug = articleSlug;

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

    // Get or create Stripe customer for the user
    let customerId: string | undefined;
    if (req.userId) {
      const user = await queryOne<any>('SELECT stripe_customer_id FROM users WHERE id = ?', [req.userId]);
      if (user?.stripe_customer_id) {
        customerId = user.stripe_customer_id;
      }
    }

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: sessionMode,
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: `${origin}/#pricing`,
      allow_promotion_codes: true,
      metadata,
    };

    if (customerId) {
      sessionParams.customer = customerId;
    } else if (req.userEmail) {
      sessionParams.customer_email = req.userEmail;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    // Save customer ID to user if created
    if (session.customer && req.userId) {
      const custId = typeof session.customer === 'string' ? session.customer : session.customer as string;
      await query('UPDATE users SET stripe_customer_id = ? WHERE id = ? AND stripe_customer_id IS NULL', [custId, req.userId]);
    }

    res.json({ url: session.url, sessionId: session.id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    console.error('[stripe] createCheckoutSession error:', message);
    res.status(500).json({ error: message });
  }
};

export const createPortalSession = async (req: AuthRequest, res: Response) => {
  try {
    // Require authentication
    if (!req.userId) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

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

    if (session.mode === 'payment') {
      res.json({
        status: session.payment_status,
        paymentType: 'one-time' as const,
        customerId: typeof session.customer === 'string' ? session.customer : '',
        formationId: session.metadata?.formationId || null,
        priceId: session.line_items?.data[0]?.price.id || null,
        subscription: null,
      });
      return;
    }

    if (!session.customer || !session.subscription) {
      res.json({
        status: session.payment_status,
        paymentType: 'subscription' as const,
        subscription: null,
      });
      return;
    }

    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);

    res.json({
      status: session.payment_status,
      paymentType: 'subscription' as const,
      customerId: typeof session.customer === 'string' ? session.customer : '',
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

  // If no webhook secret, skip verification (dev mode)
  let event: Stripe.Event;
  if (webhookSecret) {
    try {
      const stripe = getStripe();
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error('[stripe] Webhook signature verification failed:', message);
      res.status(400).json({ error: `Webhook Error: ${message}` });
      return;
    }
  } else {
    event = req.body as Stripe.Event;
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      console.log(`[stripe] checkout.session.completed: ${session.id}`);
      appendStripeEvent({ type: event.type, sessionId: session.id, customer: session.customer });

      const meta = session.metadata || {};
      const userId = meta.user_id;
      const type = meta.type as 'formation' | 'subscription' | 'pass24h' | undefined;
      const itemKey = meta.item_key || meta.formationId || '';
      const customerEmail = session.customer_details?.email || session.customer_email || '';
      const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';

      // Calculate expires_at
      let expiresAt: Date | null = null;
      const now = new Date();
      if (type === 'subscription') {
        const isAnnual = meta.priceId === process.env.STRIPE_PRICE_ANNUAL_ID || itemKey.includes('annual');
        expiresAt = new Date(now);
        expiresAt.setFullYear(expiresAt.getFullYear() + (isAnnual ? 1 : 0));
        expiresAt.setMonth(expiresAt.getMonth() + (isAnnual ? 0 : 1));
      } else if (type === 'pass24h') {
        expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      }

      // Record purchase in DB
      if (userId && itemKey) {
        try {
          const purchaseId = uuidv4();
          await query(
            `INSERT INTO purchases (id, user_id, type, item_key, stripe_session_id, amount, status, completed_at, expires_at)
             VALUES (?, ?, ?, ?, ?, ?, 'completed', NOW(), ?)`,
            [purchaseId, userId, type || 'formation', itemKey, session.id, session.amount_total || 0, expiresAt]
          );
          console.log(`[stripe] purchase recorded: user=${userId}, type=${type}, item=${itemKey}`);

          // Stocker stripe_subscription_id pour les abonnements (permet les webhooks renewal/cancel)
          if (session.mode === 'subscription' && session.subscription) {
            const subId = typeof session.subscription === 'string' ? session.subscription : '';
            if (subId) {
              await query('UPDATE purchases SET stripe_subscription_id = ? WHERE id = ?', [subId, purchaseId]);

              // Utiliser current_period_end de Stripe pour une expiration plus précise
              try {
                const sub = await stripe.subscriptions.retrieve(subId);
                const periodEnd = new Date(sub.current_period_end * 1000);
                await query('UPDATE purchases SET expires_at = ? WHERE id = ?', [periodEnd, purchaseId]);
                console.log(`[stripe] subscription linked: ${subId}, expires_at=${periodEnd.toISOString()}`);
              } catch (err: any) {
                console.error('[stripe] failed to retrieve subscription for expires_at:', err.message);
              }
            }
          }
        } catch (err: any) {
          console.error('[stripe] failed to record purchase:', err.message);
        }
      }

      // Save customer ID to user
      if (session.customer && userId) {
        const custId = typeof session.customer === 'string' ? session.customer : '';
        if (custId) {
          await query('UPDATE users SET stripe_customer_id = ? WHERE id = ? AND stripe_customer_id IS NULL', [custId, userId]);
        }
      }

      // Send emails
      if (session.mode === 'payment' && customerEmail) {
        const formationName = meta.formationId || 'Formation ProRisk';
        sendMail(customerEmail, purchaseFormationSubject(formationName), purchaseFormationHtml({
          formationName,
          thematic: meta.thematic || '',
          level: meta.level || '',
          duration: meta.duration || '',
          price: meta.price || '',
          startDate: now.toLocaleDateString('fr-FR'),
          endDate: meta.accessDays ? new Date(now.getTime() + parseInt(meta.accessDays) * 86400000).toLocaleDateString('fr-FR') : '',
          formationUrl: `${baseUrl}/formations`,
        })).catch((err) => console.error('[stripe] purchase email error:', err));
      }

      if (session.mode === 'subscription' && customerEmail) {
        const isAnnual = itemKey.includes('annual') || meta.priceId === process.env.STRIPE_PRICE_ANNUAL_ID;
        const plan = isAnnual ? 'Annuel 290€/an' : 'Mensuel 29€/mois';
        const amount = isAnnual ? '290 €' : '29 €';
        sendMail(customerEmail, subscriptionSubject, subscriptionHtml({
          plan,
          amount,
          startDate: now.toLocaleDateString('fr-FR'),
          nextRenewalDate: expiresAt ? expiresAt.toLocaleDateString('fr-FR') : '',
          accountUrl: `${baseUrl}/dashboard`,
        })).catch((err) => console.error('[stripe] subscription email error:', err));
      }
      break;
    }
    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(`[stripe] subscription.updated: ${subscription.id}`);
      appendStripeEvent({ type: event.type, subscriptionId: subscription.id, status: subscription.status });

      // Update expires_at based on current_period_end
      try {
        const purchase = await queryOne<any>(
          'SELECT id FROM purchases WHERE stripe_subscription_id = ?',
          [subscription.id]
        );
        if (purchase) {
          const newExpiry = new Date(subscription.current_period_end * 1000);
          await query('UPDATE purchases SET expires_at = ? WHERE stripe_subscription_id = ?', [newExpiry, subscription.id]);
        }
      } catch (err: any) {
        console.error('[stripe] subscription update error:', err.message);
      }
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      console.log(`[stripe] subscription.deleted: ${subscription.id}`);
      appendStripeEvent({ type: event.type, subscriptionId: subscription.id });

      try {
        // Marquer comme annulé et expiré immédiatement
        await query(
          "UPDATE purchases SET status = 'cancelled', expires_at = NOW() WHERE stripe_subscription_id = ?",
          [subscription.id]
        );
        console.log(`[stripe] subscription cancelled: ${subscription.id}`);
      } catch (err: any) {
        console.error('[stripe] subscription delete error:', err.message);
      }
      break;
    }
    default:
      console.log(`[stripe] unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
};
