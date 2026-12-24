// Ronda 2. Genera una hoja comparativa con el título "¡Felices fiestas!" en varias tipografías.
const { chromium } = require('playwright');
const path = require('path');

const FONTS = [
  { n: 'Neón (Sacramento)', q: ['Sacramento'],
    css: "font-family:'Sacramento';font-weight:400;font-size:190px;letter-spacing:0;line-height:.95" },
  { n: 'Mayúsculas finas (Italiana)', q: ['Italiana'],
    css: "font-family:'Italiana';font-weight:400;font-size:112px;letter-spacing:10px;line-height:1.05", html: 'FELICES<br>FIESTAS' },
  { n: 'Mayúsculas clásicas (Cinzel)', q: ['Cinzel:wght@500'],
    css: "font-family:'Cinzel';font-weight:500;font-size:104px;letter-spacing:6px;line-height:1.1", html: 'FELICES<br>FIESTAS' },
  { n: 'Minimalista espaciada (Josefin Sans)', q: ['Josefin+Sans:wght@200'],
    css: "font-family:'Josefin Sans';font-weight:200;font-size:96px;letter-spacing:22px;line-height:1.15", html: 'FELICES<br>FIESTAS' },
  { n: 'Ancha tecnológica (Syncopate)', q: ['Syncopate:wght@700'],
    css: "font-family:'Syncopate';font-weight:700;font-size:82px;letter-spacing:4px;line-height:1.2", html: 'FELICES<br>FIESTAS' },
  { n: 'Redondeada, como el logo (Comfortaa)', q: ['Comfortaa:wght@600'],
    css: "font-family:'Comfortaa';font-weight:600;font-size:124px;letter-spacing:-3px;line-height:1.08" },
  { n: 'Combinada: mayúsculas + manuscrita', q: ['Josefin+Sans:wght@300', 'Allura'],
    css: "font-family:'Allura';font-weight:400;font-size:200px;letter-spacing:0;line-height:.8",
    html: "<span style=\"display:block;font-family:'Josefin Sans';font-weight:300;font-size:46px;letter-spacing:26px;padding-left:26px;line-height:1.6\">FELICES</span>Fiestas" },
  { n: 'Combinada: delgada + gruesa (Outfit)', q: [],
    css: "font-family:'Outfit';font-size:150px;letter-spacing:-4px;line-height:.98",
    html: "<span style=\"font-weight:200\">Felices</span><br><span style=\"font-weight:700\">fiestas</span>" },
];

(async () => {
  const out = process.argv[2] || path.join(__dirname, 'opciones');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const [i, f] of FONTS.entries()) {
    await page.goto('file://' + path.join(__dirname, 'tarjeta.html'), { waitUntil: 'networkidle' });
    if (f.q.length) await page.addStyleTag({ url: `https://fonts.googleapis.com/css2?${f.q.map(q => 'family=' + q).join('&')}&display=swap` });
    if (f.html) await page.evaluate(h => { document.querySelector('.title').innerHTML = h; }, f.html);
    await page.addStyleTag({ content: `.title{${f.css}}` });
    await page.evaluate(async () => { await document.fonts.ready; });
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${i + 1}.png`, clip: { x: 0, y: 60, width: 1080, height: 580 } });
  }
  await browser.close();
  console.log(FONTS.map((f, i) => `${i + 1}. ${f.n}`).join('\n'));
})();
