import { layout } from './layout.html'

export function purchaseFormationSubject(formationName: string) {
  return `Votre formation ProRisk est disponible — ${formationName}`
}

export function purchaseFormationHtml(vars: {
  formationName: string
  thematic: string
  level: string
  duration: string
  price: string
  startDate: string
  endDate: string
  formationUrl: string
}) {
  return layout(purchaseFormationSubject(vars.formationName), `
    <h2>Votre formation est disponible !</h2>
    <p>Merci pour votre achat. Voici le récapitulatif :</p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;">
      <tr><td style="padding:6px 0;color:#666;">Formation</td><td style="padding:6px 0;font-weight:600;">${vars.formationName}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Thématique</td><td style="padding:6px 0;">${vars.thematic}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Niveau</td><td style="padding:6px 0;">${vars.level}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Durée d'accès</td><td style="padding:6px 0;">${vars.duration}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Montant</td><td style="padding:6px 0;">${vars.price}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Accès du</td><td style="padding:6px 0;">${vars.startDate} au ${vars.endDate}</td></tr>
    </table>
    <p style="text-align:center;margin:28px 0;">
      <a href="${vars.formationUrl}" class="btn">Commencer ma formation</a>
    </p>
    <p style="font-size:13px;color:#666;">Un <strong>certificat de formation</strong> vous sera délivré après validation du QCM final (score minimum : 12/20).</p>
    <p>L'équipe ProRisk</p>
  `)
}
