import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  createCheckoutSession,
  createPortalSession,
  getSubscription,
  handleWebhook,
} from './stripe.js';
import mailRouter from './mail-routes.js';

dotenv.config({ override: true });

const app = express();
const PORT = process.env.PORT || 3001;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.post(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  handleWebhook,
);

app.use(cors());
app.use(express.json());

app.post('/api/create-checkout-session', createCheckoutSession);
app.post('/api/create-portal-session', createPortalSession);
app.get('/api/subscription', getSubscription);

// Mail & newsletter routes
app.use(mailRouter);

const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));
app.get('/{*path}', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[server] running on http://0.0.0.0:${PORT}`);
});
