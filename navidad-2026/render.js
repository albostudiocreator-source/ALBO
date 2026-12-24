// Renderiza tarjeta.html a PNG (1080x1350, formato 4:5 para WhatsApp/Instagram)
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const scale = Number(process.argv[2] || 2);
  const out = process.argv[3] || path.join(__dirname, 'tarjeta-albo-navidad.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: scale });
  await page.goto('file://' + path.join(__dirname, 'tarjeta.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out });
  await browser.close();
  console.log(out);
})();
