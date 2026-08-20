import { Router } from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { sendMail } from './mailer.js';
import { welcomeHtml, welcomeSubject } from './emails/welcome.html.js';
import { purchaseFormationHtml, purchaseFormationSubject } from './emails/purchase-formation.html.js';
import { subscriptionHtml, subscriptionSubject } from './emails/subscription.html.js';
import { newsletterConfirmHtml, newsletterConfirmSubject } from './emails/newsletter-confirm.html.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Use /tmp in production (read-only filesystem elsewhere), local ./data in dev
const dataDir = process.env.NODE_ENV === 'production' 
  ? '/tmp/prorisk-data'
  : path.resolve(__dirname, '../data');
const newsletterFile = path.join(dataDir, 'newsletter.json');
const stripeEventsFile = path.join(dataDir, 'stripe-events.json');

function ensureDataDir() {
  try {
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  } catch (err) {
    console.warn('[mail-routes] Cannot create data dir:', dataDir, err);
  }
}

function readNewsletter(): { email: string; timestamp: string; token: string; subscribed: boolean }[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(newsletterFile)) return [];
    return JSON.parse(fs.readFileSync(newsletterFile, 'utf-8'));
  } catch (err) {
    console.warn('[mail-routes] readNewsletter error:', err);
    return [];
  }
}

function writeNewsletter(data: unknown) {
  try {
    ensureDataDir();
    fs.writeFileSync(newsletterFile, JSON.stringify(data, null, 2));
  } catch (err) {
    console.warn('[mail-routes] writeNewsletter error:', err);
  }
}

export function appendStripeEvent(event: unknown) {
  try {
    ensureDataDir();
    let events: unknown[] = [];
    if (fs.existsSync(stripeEventsFile)) {
      try { events = JSON.parse(fs.readFileSync(stripeEventsFile, 'utf-8')); } catch { events = []; }
    }
    events.push({ timestamp: new Date().toISOString(), event });
    fs.writeFileSync(stripeEventsFile, JSON.stringify(events, null, 2));
  } catch (err) {
    console.warn('[mail-routes] appendStripeEvent error (non-fatal):', err);
  }
}

const router = Router();

// POST /api/mail/test — send a test email
router.post('/api/mail/test', async (req: Request, res: Response) => {
  const { to } = req.body as { to?: string };
  if (!to || !to.includes('@')) {
    res.status(400).json({ error: 'Valid email required' });
    return;
  }
  const ok = await sendMail(to, '[Test] ProRisk Formations', `
    <h2>Email de test</h2>
    <p>Cet email confirme que la configuration SMTP de ProRisk Formations fonctionne correctement.</p>
    <p>Horodatage : ${new Date().toISOString()}</p>
  `);
  res.json({ ok });
});

// POST /api/newsletter/subscribe — subscribe to newsletter
router.post('/api/newsletter/subscribe', async (req: Request, res: Response) => {
  const { email } = req.body as { email?: string };
  if (!email || !email.includes('@')) {
    res.status(400).json({ error: 'Valid email required' });
    return;
  }

  const existing = readNewsletter();
  const found = existing.find((s) => s.email === email);

  if (found) {
    if (found.subscribed) {
      res.json({ ok: true, already: true });
      return;
    }
    found.subscribed = true;
    found.timestamp = new Date().toISOString();
    writeNewsletter(existing);
  } else {
    const token = crypto.randomUUID();
    existing.push({ email, timestamp: new Date().toISOString(), token, subscribed: true });
    writeNewsletter(existing);
  }

  // Send newsletter confirmation with 3 free articles
  const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';
  const freeArticles = [
    { title: 'Décret n°2024 : traçabilité de l\'empoussièrement amiante', url: `${baseUrl}/ressources/decret-2024-tracabilite-empoussierement-amiante` },
    { title: 'Décret n°2024 : VLEP du plomb divisées par trois', url: `${baseUrl}/ressources/decret-2024-vlep-plomb-divisees-par-trois` },
    { title: 'Carto Silice BTP : résultats campagne de mesurage OPPBTP', url: `${baseUrl}/ressources/carto-silice-btp-resultats-campagne-mesurage-oppbtp` },
  ];

  const subscriber = readNewsletter().find((s) => s.email === email);
  const token = subscriber?.token || '';
  const unsubUrl = `${baseUrl}/newsletter/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;

  await sendMail(email, newsletterConfirmSubject, newsletterConfirmHtml(freeArticles, unsubUrl));
  res.json({ ok: true });
});

// POST /api/mail/welcome — send welcome email
router.post('/api/mail/welcome', async (req: Request, res: Response) => {
  const { email, name } = req.body as { email?: string; name?: string };
  if (!email || !email.includes('@')) {
    res.status(400).json({ error: 'Valid email required' });
    return;
  }
  const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';
  const ok = await sendMail(email, welcomeSubject, welcomeHtml(name || '', `${baseUrl}/login`));
  res.json({ ok });
});

// POST /api/mail/purchase — send purchase confirmation (internal)
router.post('/api/mail/purchase', async (req: Request, res: Response) => {
  const { email, formationName, thematic, level, duration, price, startDate, endDate } = req.body as {
    email?: string; formationName?: string; thematic?: string; level?: string;
    duration?: string; price?: string; startDate?: string; endDate?: string;
  };
  if (!email || !formationName) {
    res.status(400).json({ error: 'email and formationName required' });
    return;
  }
  const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';
  const ok = await sendMail(email, purchaseFormationSubject(formationName), purchaseFormationHtml({
    formationName, thematic: thematic || '', level: level || '',
    duration: duration || '', price: price || '',
    startDate: startDate || '', endDate: endDate || '',
    formationUrl: `${baseUrl}/formations`,
  }));
  res.json({ ok });
});

// POST /api/mail/subscription — send subscription confirmation (internal)
router.post('/api/mail/subscription', async (req: Request, res: Response) => {
  const { email, plan, amount, startDate, nextRenewalDate } = req.body as {
    email?: string; plan?: string; amount?: string; startDate?: string; nextRenewalDate?: string;
  };
  if (!email) {
    res.status(400).json({ error: 'email required' });
    return;
  }
  const baseUrl = process.env.APP_BASE_URL || process.env.APP_ORIGIN || 'http://localhost:5000';
  const ok = await sendMail(email, subscriptionSubject, subscriptionHtml({
    plan: plan || 'Mensuel 29€/mois', amount: amount || '29 €',
    startDate: startDate || new Date().toLocaleDateString('fr-FR'),
    nextRenewalDate: nextRenewalDate || '', accountUrl: `${baseUrl}/dashboard`,
  }));
  res.json({ ok });
});

// GET /newsletter/unsubscribe — unsubscribe
router.get('/newsletter/unsubscribe', (req: Request, res: Response) => {
  const email = req.query.email as string;
  const token = req.query.token as string;
  if (!email || !token) {
    res.status(400).send('<html><body><p>Lien invalide.</p></body></html>');
    return;
  }

  const subs = readNewsletter();
  const found = subs.find((s) => s.email === email && s.token === token);
  if (found) {
    found.subscribed = false;
    writeNewsletter(subs);
  }

  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Désabonnement</title>
<style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#0B1524;color:#f4f4f5;}
.card{text-align:center;padding:48px;border:1px solid #333;border-radius:16px;max-width:400px;}
h1{color:#F5A623;margin:0 0 16px;}p{color:#aaa;}</style></head>
<body><div class="card"><h1>Désabonnement confirmé</h1><p>Vous ne recevrez plus nos emails. Vous pouvez vous réabonner à tout moment.</p></div></body></html>`);
});

export default router;
