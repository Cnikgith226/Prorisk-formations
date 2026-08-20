import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createCheckoutSession,
  createPortalSession,
  getSubscription,
  handleWebhook,
} from './stripe.js';
import mailRouter from './mail-routes.js';
import authRouter from './auth-routes.js';
import accessRouter from './access-routes.js';
import { adminRouter, publicRouter } from './admin-routes.js';
import { initDB } from './db.js';
import { migrateArticles } from './migrate-articles.js';
import { verifyToken } from './middleware/auth.js';

const app = express();
const PORT = process.env.PORT || 3001;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Stripe webhook needs raw body
app.post(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  handleWebhook,
);

app.use(cors());
app.use(express.json());

// Auth routes
app.use('/api/auth', authRouter);

// Access routes
app.use('/api', accessRouter);

// Stripe routes (require authentication)
app.post('/api/create-checkout-session', verifyToken, createCheckoutSession);
app.post('/api/create-portal-session', verifyToken, createPortalSession);
app.get('/api/subscription', getSubscription);

// Mail & newsletter routes
app.use(mailRouter);

// Routes publiques (articles, formations slides) — sans auth admin
app.use('/api', publicRouter);

// Routes admin — protégées par requireAdmin
app.use('/api/admin', adminRouter);

const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));
app.get('/{*path}', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Initialize database and start server
async function start() {
  try {
    await initDB();
    console.log('[db] initialized');
  } catch (err: any) {
    console.error('[db] init error:', err.message);
  }

  // Démarrer le serveur immédiatement pour éviter le timeout FaaS
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[server] running on http://0.0.0.0:${PORT}`);
  });

  // Migration des articles en arrière-plan (non-bloquant)
  migrateArticles()
    .then((migrated) => {
      if (migrated > 0) {
        console.log(`[migration] ${migrated} article(s) migré(s) vers la BDD`);
      }
    })
    .catch((err) => {
      console.error('[migration] error:', err.message);
    });
}

start();
