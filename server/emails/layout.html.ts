export function layout(title: string, body: string, opts?: { unsubscribeUrl?: string }) {
  const unsub = opts?.unsubscribeUrl
    ? `<tr><td style="padding:24px 0 0;text-align:center;font-size:12px;color:#999;">
        <a href="${opts.unsubscribeUrl}" style="color:#999;text-decoration:underline;">Se désabonner</a>
      </td></tr>`
    : ''

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <style>
    body{margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}
    .wrapper{max-width:600px;margin:0 auto;background:#ffffff;}
    .header{background:#0B1524;padding:24px 32px;text-align:center;}
    .header h1{margin:0;font-size:20px;color:#F5A623;letter-spacing:0.02em;}
    .body{padding:32px;color:#333;font-size:15px;line-height:1.6;}
    .body h2{color:#0B1524;font-size:18px;margin:0 0 12px;}
    .body a{color:#F5A623;text-decoration:none;}
    .btn{display:inline-block;background:#F5A623;color:#0B1524;padding:12px 28px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;}
    .footer{background:#0B1524;padding:20px 32px;text-align:center;font-size:12px;color:#888;}
    .footer p{margin:4px 0;}
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>ProRisk Formations</h1>
    </div>
    <div class="body">
      ${body}
    </div>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#0B1524;">
      ${unsub}
      <tr><td class="footer" style="padding:20px 32px;text-align:center;font-size:12px;color:#888;">
        <p>ProRisk Formations — Sensibilisation aux risques BTP</p>
        <p>© ${new Date().getFullYear()} ProRisk Formations. Tous droits réservés.</p>
      </td></tr>
    </table>
  </div>
</body>
</html>`
}
