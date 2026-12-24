// Genera una hoja comparativa con el título "¡Felices fiestas!" en varias tipografías.
const { chromium } = require('playwright');
const path = require('path');

const FONTS = [
  { n: 'Playfair Display',  q: 'Playfair+Display:ital,wght@1,600', css: "font-family:'Playfair Display';font-style:italic;font-weight:600;font-size:140px;letter-spacing:-2px" },
  { n: 'Cormorant Garamond', q: 'Cormorant+Garamond:ital,wght@1,600', css: "font-family:'Cormorant Garamond';font-style:italic;font-weight:600;font-size:165px;letter-spacing:-2px" },
  { n: 'DM Serif Display',  q: 'DM+Serif+Display', css: "font-family:'DM Serif Display';font-weight:400;font-size:150px;letter-spacing:-2px" },
  { n: 'Fraunces',          q: 'Fraunces:ital,opsz,wght@1,144,500', css: "font-family:'Fraunces';font-style:italic;font-weight:500;font-size:145px;letter-spacing:-3px" },
  { n: 'Great Vibes',       q: 'Great+Vibes', css: "font-family:'Great Vibes';font-weight:400;font-size:165px;letter-spacing:0;line-height:1.05" },
  { n: 'Parisienne',        q: 'Parisienne', css: "font-family:'Parisienne';font-weight:400;font-size:150px;letter-spacing:0;line-height:1.1" },
  { n: 'Unbounded',         q: 'Unbounded:wght@500', css: "font-family:'Unbounded';font-weight:500;font-size:108px;letter-spacing:-3px;line-height:1.08" },
  { n: 'Bodoni Moda',       q: 'Bodoni+Moda:ital,opsz,wght@1,96,500', css: "font-family:'Bodoni Moda';font-style:italic;font-weight:500;font-size:145px;letter-spacing:-2px" },
];

(async () => {
  const out = process.argv[2] || path.join(__dirname, 'opciones');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const [i, f] of FONTS.entries()) {
    await page.goto('file://' + path.join(__dirname, 'tarjeta.html'), { waitUntil: 'networkidle' });
    await page.addStyleTag({ url: `https://fonts.googleapis.com/css2?family=${f.q}&display=swap` });
    await page.addStyleTag({ content: `.title{${f.css}}` });
    await page.evaluate(async () => { await document.fonts.ready; });
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${i + 1}.png`, clip: { x: 0, y: 60, width: 1080, height: 540 } });
  }
  await browser.close();
  console.log(FONTS.map((f, i) => `${i + 1}. ${f.n}`).join('\n'));
})();
