import { layout } from './layout.html'

export const welcomeSubject = 'Bienvenue sur ProRisk Formations'

export function welcomeHtml(name: string, loginUrl: string) {
  const displayName = name || 'futur apprenant'
  return layout(welcomeSubject, `
    <h2>Bonjour ${displayName},</h2>
    <p>Bienvenue sur <strong>ProRisk Formations</strong> ! Votre compte est actif.</p>
    <p>Nous proposons des formations de sensibilisation en ligne sur <strong>4 thématiques réglementaires</strong> :</p>
    <ul style="padding-left:20px;">
      <li>Amiante — repérage, procédures, gestion des déchets</li>
      <li>Plomb — VLEP, protection collective, suivi médical</li>
      <li>Silice cristalline — poussières, captage, VLEP</li>
      <li>Curage & Démolition — PEMD, tri sélectif, déchets</li>
    </ul>
    <p style="text-align:center;margin:28px 0;">
      <a href="${loginUrl}" class="btn">Accéder aux formations</a>
    </p>
    <p>Chaque formation est conforme au Code du travail et délivre un <strong>certificat de formation</strong> après validation du QCM final.</p>
    <p>À bientôt,<br>L'équipe ProRisk</p>
  `)
}
