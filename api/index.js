const crypto = require('crypto');

module.exports = (req, res) => {
  // Vercel تعامل مع المسار كـ /api/suspend
  const path = req.url.split('?')[0];

  // صفحة لوحة التحكم
  if (path === '/api/suspend' || path === '/api/suspend/') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
    <title>لوحة التحكم</title><style>
    body{font-family:Tahoma,sans-serif;background:#0a0e17;color:#e6edf3;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;box-sizing:border-box}
    .panel{background:#131a26;padding:40px;border-radius:16px;border:1px solid #1f2a3a;width:100%;max-width:380px;text-align:center}
    h1{font-size:22px;margin:0 0 24px}
    .state{padding:16px;border-radius:10px;font-weight:700;margin-bottom:24px;background:rgba(74,222,128,.1);color:#4ade80;border:1px solid rgba(74,222,128,.3)}
    p{color:#8b98a9;line-height:1.6}
    </style></head><body><div class="panel"><h1>لوحة التحكم</h1>
    <div class="state">السيرفر يعمل طبيعياً</div>
    <p>تم ربط السيرفر بنجاح على Vercel.</p></div></body></html>`);
    return;
  }

  // أي مسار ثاني يظهر صفحة السيرفر
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
  <title>السيرفر</title><style>body{background:#0a0e17;color:#e6edf3;text-align:center;padding:50px;font-family:Tahoma}</style>
  </head><body><h1>مرحباً بك في السيرفر</h1><p>السيرفر يعمل بنجاح.</p></body></html>`);
};
