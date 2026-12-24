// Renderiza tarjeta-pinterest.html a PNG (1080x1920, formato 9:16 para estados e historias)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const scale = Number(process.argv[2] || 2);
  const out = process.argv[3] || path.join(__dirname, 'tarjeta-albo-navidad-azul.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await page.goto('file://' + path.join(__dirname, 'tarjeta-pinterest.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out });
  await browser.close();
  console.log(out);
})();
