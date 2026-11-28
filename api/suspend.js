export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>لوحة التحكم</title>
      <style>
        body { font-family: Tahoma, sans-serif; background: #0a0e17; color: #e6edf3; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
        .panel { background: #131a26; padding: 40px; border-radius: 16px; border: 1px solid #1f2a3a; text-align: center; width: 100%; max-width: 400px; }
        h1 { font-size: 22px; margin-bottom: 20px; }
        .status { padding: 15px; border-radius: 10px; font-weight: bold; background: rgba(74, 222, 128, 0.1); color: #4ade80; border: 1px solid rgba(74, 222, 128, 0.3); }
      </style>
    </head>
    <body>
      <div class="panel">
        <h1>لوحة التحكم</h1>
        <div class="status">السيرفر يعمل بنجاح على Vercel!</div>
      </div>
    </body>
    </html>
  `);
}
