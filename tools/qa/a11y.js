const { chromium } = require('playwright');
// axe-core: npm i axe-core --prefix tools/qa/axe  (o define AXE_PATH)
const axe = require('fs').readFileSync(process.env.AXE_PATH || __dirname + '/axe/node_modules/axe-core/axe.min.js', 'utf8');
(async () => { const b = await chromium.launch();
 for (const [w, h, name, opt] of [[1440, 900, 'escritorio', {}], [390, 844, 'celular', { isMobile: true, hasTouch: true }], [720, 900, 'zoom200', { deviceScaleFactor: 2 }]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, ...opt });
  await p.emulateMedia({ reducedMotion: 'reduce' }); // todo visible y quieto, para medir contraste real
  await p.goto('http://localhost:3100', { waitUntil: 'load' }); await p.waitForTimeout(800);
  for (let y = 0; y < 15000; y += 600) { await p.mouse.wheel(0, 600); await p.waitForTimeout(40); }
  await p.waitForTimeout(1500); await p.evaluate(() => scrollTo(0, 0));
  await p.addScriptTag({ content: axe });
  const r = await p.evaluate(async () => { const res = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }); return res.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, t: v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(1, 2).join('')) })); });
  const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log('==', name, 'violaciones:', r.length, 'scroll horizontal:', sw); r.forEach(v => console.log(JSON.stringify(v)));
 }
 // Teclado: llegar al auricular y activarlo
 const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
 await p.goto('http://localhost:3100', { waitUntil: 'load' }); await p.waitForTimeout(2000);
 const hs = p.locator('button[aria-label^="Descolgar"]:visible'); await hs.focus();
 const ring = await hs.evaluate(e => ({ outline: getComputedStyle(e).outlineStyle, w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height) }));
 await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
 const after = await p.evaluate(() => ({ active: document.activeElement?.id || document.activeElement?.tagName, log: document.querySelector('[role=log]')?.innerText.slice(-120) }));
 console.log('auricular', JSON.stringify(ring), JSON.stringify(after));
 await b.close(); })();
