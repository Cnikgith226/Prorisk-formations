import { layout } from './layout.html'

export function accessExpiringSubject(daysLeft: number) {
  if (daysLeft <= 1) return 'Dernier jour : votre accès expire demain'
  return `Votre accès expire dans ${daysLeft} jours`
}

export function accessExpiringHtml(vars: {
  formationName: string
  endDate: string
  renewUrl: string
  daysLeft: number
}) {
  const urgency =
    vars.daysLeft <= 1
      ? '<p style="color:#e53e3e;font-weight:600;">Votre accès expire demain !</p>'
      : `<p>Votre accès expire dans <strong>${vars.daysLeft} jours</strong> (le ${vars.endDate}).</p>`

  return layout(accessExpiringSubject(vars.daysLeft), `
    <h2>Votre accès arrive à échéance</h2>
    <p>Formation : <strong>${vars.formationName}</strong></p>
    ${urgency}
    <p>Pour ne pas perdre vos progrès et continuer votre formation, vous pouvez renouveler votre accès dès maintenant.</p>
    <p style="text-align:center;margin:28px 0;">
      <a href="${vars.renewUrl}" class="btn">Renouveler mon accès</a>
    </p>
    <p>L'équipe ProRisk</p>
  `)
}
