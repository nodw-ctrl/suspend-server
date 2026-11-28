const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const FLAG = path.join(__dirname, '.maintenance');
const PASS_FILE = path.join(__dirname, '.suspend_pass');

app.use(express.urlencoded({ extended: true }));

let passHash;
if (!fs.existsSync(PASS_FILE)) {
  const pw = crypto.randomBytes(4).toString('hex');
  passHash = crypto.createHash('sha256').update(pw).digest('hex');
  fs.writeFileSync(PASS_FILE, passHash);
  console.log(`\n=== كلمة المرور: ${pw} ===\n`);
} else {
  passHash = fs.readFileSync(PASS_FILE, 'utf8');
}

const isSuspended = () => fs.existsSync(FLAG);
const setSuspend = (on) => on ? fs.writeFileSync(FLAG, new Date().toISOString()) : fs.existsSync(FLAG) && fs.unlinkSync(FLAG);

const auth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [type, creds] = header.split(' ');
  if (type === 'Basic') {
    const [, pass] = Buffer.from(creds, 'base64').toString().split(':');
    if (crypto.createHash('sha256').update(pass || '').digest('hex') === passHash) return next();
  }
  res.set('WWW-Authenticate', 'Basic realm="Suspend"');
  res.status(401).send('كلمة مرور مطلوبة');
};

app.get('/suspend', auth, (req, res) => {
  res.send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>لوحة التحكم</title><style>
  body{font-family:Tahoma,sans-serif;background:#0a0e17;color:#e6edf3;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;box-sizing:border-box}
  .panel{background:#131a26;padding:40px;border-radius:16px;border:1px solid #1f2a3a;width:100%;max-width:380px}
  h1{font-size:22px;margin:0 0 24px;text-align:center}
  .state{padding:16px;border-radius:10px;text-align:center;font-weight:700;margin-bottom:24px}
  .state.on{background:rgba(74,222,128,.1);color:#4ade80;border:1px solid rgba(74,222,128,.3)}
  .state.off{background:rgba(255,77,77,.1);color:#ff6b6b;border:1px solid rgba(255,77,77,.3)}
  button{width:100%;padding:15px;border:0;border-radius:10px;font-weight:700;cursor:pointer;font-size:16px}
  .s{background:linear-gradient(135deg,#ff4d4d,#b30000);color:#fff}
  .r{background:linear-gradient(135deg,#22c55e,#15803d);color:#fff}
  </style></head><body><div class="panel">
  <h1>لوحة التحكم</h1>
  <div class="state ${isSuspended() ? 'off' : 'on'}">
  ${isSuspended() ? 'السيرفر معلّق الآن' : 'السيرفر يعمل طبيعياً'}
  </div>
  <form method="post" action="/toggle">${isSuspended()
    ? '<button class="r" name="a" value="off">استئناف السيرفر</button>'
    : '<button class="s" name="a" value="on">تعليق السيرفر</button>'}
  </form></div></body></html>`);
});

app.post('/toggle', auth, (req, res) => {
  setSuspend(req.body.a === 'on');
  res.redirect('/suspend');
});

app.use((req, res, next) => {
  if (isSuspended() && req.path !== '/suspend') {
    return res.status(503).send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>السيرفر معلّق</title><style>
    body{font-family:Tahoma,sans-serif;background:#0a0e17;color:#e6edf3;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;box-sizing:border-box}
    .box{background:#131a26;padding:50px 30px;border-radius:20px;text-align:center;max-width:400px;width:100%}
    .icon{font-size:50px;margin-bottom:20px}
    h1{color:#ff4d4d;margin-bottom:10px}
    p{color:#8b98a9;line-height:1.6}
    </style></head><body><div class="box"><div class="icon">🚫</div><h1>السيرفر معلّق</h1><p>تم إيقاف السيرفر مؤقتاً من قبل الإدارة. يرجى المحاولة لاحقاً.</p></div></body></html>`);
  }
  next();
});

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">
  <title>السيرفر</title><style>body{background:#0a0e17;color:#e6edf3;text-align:center;padding:50px;font-family:Tahoma}</style>
  </head><body><h1>مرحباً بك في السيرفر</h1><p>السيرفر يعمل. الإدارة تستطيع تعليقه من <a href="/suspend" style="color:#ff6b6b">هنا</a>.</p></body></html>`);
});

app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));
