// Valeurs publiques Stripe (destinées au navigateur, sans risque)
// Les variables VITE_ ne sont pas injectées au build par la plateforme Coze,
// donc on les définit en dur ici.
export const STRIPE_PUBLISHABLE_KEY = 'pk_test_51U641kQM5LtIjhrCcU1WnHI1Qv7GG6juV4eJo3ZP0fgD4IcyICRKo4RTmB81Uw9JQXx5YJ8WEr5L4RpL5ULiNV1x00tRax2cN1'

export const STRIPE_PRICE_IDS = {
  // Abonnements
  monthly: 'price_1U649UQM5LtIjhrCTYugD1Fq',
  annual: 'price_1U64BWQM5LtIjhrClrN0vb5X',
  // Formations one-time
  essentiel: 'price_1U6599QM5LtIjhrCtwJ4hPK8',
  complet: 'price_1U65AQM5LtIjhrCCMEwVf60',
  premium: 'price_1U65AQM5LtIjhrCHSYjqUZX',
  // Pass 24h
  pass24h: 'price_1U65PtQM5LtIjhrCUHfLLC01',
} as const
