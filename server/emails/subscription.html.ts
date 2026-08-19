import { layout } from './layout.html'

export const subscriptionSubject = 'Votre abonnement ProRisk est actif'

export function subscriptionHtml(vars: {
  plan: string
  amount: string
  startDate: string
  nextRenewalDate: string
  accountUrl: string
}) {
  return layout(subscriptionSubject, `
    <h2>Votre abonnement est actif</h2>
    <p>Merci pour votre abonnement ProRisk Formations !</p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;">
      <tr><td style="padding:6px 0;color:#666;">Formule</td><td style="padding:6px 0;font-weight:600;">${vars.plan}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Montant</td><td style="padding:6px 0;">${vars.amount}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Date de début</td><td style="padding:6px 0;">${vars.startDate}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Prochain renouvellement</td><td style="padding:6px 0;">${vars.nextRenewalDate}</td></tr>
    </table>
    <p>Votre abonnement vous donne accès à <strong>toutes les formations</strong> (4 thématiques × 3 niveaux), aux <strong>articles premium</strong> et au <strong>certificat de formation</strong> pour chaque QCM validé.</p>
    <p style="text-align:center;margin:28px 0;">
      <a href="${vars.accountUrl}" class="btn">Gérer mon abonnement</a>
    </p>
    <p>L'équipe ProRisk</p>
  `)
}
