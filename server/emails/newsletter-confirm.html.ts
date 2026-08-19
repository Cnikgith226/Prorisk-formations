import { layout } from './layout.html'

export const newsletterConfirmSubject = 'Votre extrait gratuit — Prévention des risques BTP'

export function newsletterConfirmHtml(
  articles: { title: string; url: string }[],
  unsubscribeUrl: string,
) {
  const articleList = articles
    .map((a) => `<li style="margin:8px 0;"><a href="${a.url}">${a.title}</a></li>`)
    .join('')

  return layout(
    newsletterConfirmSubject,
    `
    <h2>Votre extrait gratuit est prêt</h2>
    <p>Voici une sélection de nos meilleurs articles gratuits sur la prévention des risques BTP :</p>
    <ul style="padding-left:20px;">
      ${articleList}
    </ul>
    <p>Ces articles couvrent la réglementation, les bonnes pratiques de prévention et les dernières actualités du secteur.</p>
    <p style="text-align:center;margin:28px 0;">
      <a href="${articles[0]?.url || '/ressources'}" class="btn">Lire les articles</a>
    </p>
    <p>À bientôt,<br>L'équipe ProRisk</p>
  `,
    { unsubscribeUrl },
  )
}
