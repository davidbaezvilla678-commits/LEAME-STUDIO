const { chromium } = require('playwright');
const URL = process.env.URL || 'http://localhost:3000';
const results = [];
const check = (id, ok, detail = '') => { results.push({ id, ok, detail }); };
const wait = (p, ms) => p.waitForTimeout(ms);

async function newPage(b, w, h, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, ...opts });
  const p = await ctx.newPage();
  p._errors = [];
  p.on('pageerror', e => p._errors.push(e.message));
  p.on('console', m => m.type() === 'error' && p._errors.push(m.text()));
  await p.goto(URL, { waitUntil: 'networkidle' });
  await wait(p, 1500);
  return p;
}
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

(async () => {
  const b = await chromium.launch();
  const allErrors = [];

  /* ---------- Escritorio 1440 ---------- */
  {
    const p = await newPage(b, 1440, 900);
    // A1 teclado: Tab hasta un botón rápido y Enter
    await p.locator('#conversemos').scrollIntoViewIfNeeded(); await wait(p, 900);
    const chip = p.locator('[role=group][aria-label="Respuestas rápidas"] button', { hasText: 'Cotizar' });
    await chip.focus();
    const y0 = await p.evaluate(() => scrollY);
    await p.keyboard.press('Enter'); await wait(p, 400);
    const af = await p.evaluate(() => document.activeElement?.id);
    const y1 = await p.evaluate(() => scrollY);
    check('A1 foco al campo tras botón rápido (teclado, 1440)', af === 'chat-input' && Math.abs(y1 - y0) < 3, `activo=${af} scroll ${y0}→${y1}`);
    // A4 botones dentro de la conversación, bajo el saludo
    const inLog = await p.$eval('[role=group][aria-label="Respuestas rápidas"]', g => !!g.closest('[data-lenis-prevent]'));
    check('A4 botones rápidos dentro de la conversación', inLog);
    // A5 cotización a medias
    await wait(p, 2500);
    await p.fill('#chat-input', 'Branding'); await p.press('#chat-input', 'Enter'); await wait(p, 1800);
    const before = await p.$$eval('[role=log] ol > li', l => l.length);
    await p.locator('#inicio a', { hasText: 'Pedir cotización' }).first().click(); await wait(p, 2200);
    const logTxt = await p.$eval('[role=log]', l => l.innerText);
    const chips = await p.$$eval('[aria-label="Respuestas rápidas"] button', bs => bs.map(b => b.innerText));
    check('A5 no reinicia y pregunta "¿Empezamos de nuevo?"', /Empezamos de nuevo/.test(logTxt) && chips.includes('Sí, empezar de nuevo') && chips.includes('Seguir donde iba') && !/Va\. Te hago cuatro preguntas[\s\S]*Va\. Te hago/.test(logTxt), `opciones=${chips.join(' | ')}`);
    await p.locator('#conversemos').scrollIntoViewIfNeeded(); await wait(p, 600);
    await p.click('text=Seguir donde iba'); await wait(p, 2000);
    const last = await p.$$eval('[role=log] ol > li', l => l[l.length - 1].innerText);
    check('A5 "Seguir donde iba" retoma la pregunta pendiente', /negocio/.test(last), last.replace(/\s+/g, ' ').slice(0, 80));
    await p.locator('#inicio a', { hasText: 'Pedir cotización' }).first().click(); await wait(p, 2000);
    await p.locator('#conversemos').scrollIntoViewIfNeeded(); await wait(p, 500);
    await p.click('text=Sí, empezar de nuevo'); await wait(p, 2800);
    const lastQ = await p.$$eval('[role=log] ol > li', l => l[l.length - 1].innerText);
    check('A5 "Sí" empieza de nuevo (primera pregunta: servicio)', /Qué servicio te interesa/.test(lastQ), lastQ.slice(0, 60));
    // A3 Cotizar de servicios
    await p.locator('#servicios ol > li').first().scrollIntoViewIfNeeded(); await p.mouse.move(5, 5); await wait(p, 900);
    const cot = p.locator('#servicios ol > li a[aria-label^="Cotizar"]').first();
    const op0 = await cot.evaluate(e => getComputedStyle(e).opacity);
    await p.locator('#servicios ol > li h3').first().hover(); await wait(p, 700);
    const op1 = await cot.evaluate(e => getComputedStyle(e).opacity);
    await p.mouse.move(5, 5); await wait(p, 700);
    await cot.focus(); await wait(p, 700);
    const op2 = await cot.evaluate(e => getComputedStyle(e).opacity);
    check('A3 "Cotizar →" visible a 0.7 (AA), 1 en hover y foco', +op0 === 0.7 && +op1 === 1 && +op2 === 1, `reposo=${op0} hover=${op1} foco=${op2}`);
    // C13 línea 3px
    const lineH = await p.$eval('#servicios ol > li > span[aria-hidden]:last-child', e => getComputedStyle(e).height);
    check('C13 línea rosa de 3px', lineH === '3px', lineH);
    // A6
    const dl = await p.$eval('#contacto dl', d => d.innerText);
    check('A6 sin "Correo" duplicado en la lista lateral', !/correo/i.test(dl), dl.replace(/\s+/g, ' '));
    // B7
    const heroT = await p.evaluate(() => ({ h1: document.querySelector('#hero-title span[aria-hidden]').textContent, tag: /Every brand has a story/.test(document.querySelector('#inicio').textContent), stamp: !!document.querySelector('[data-stamp-spin]'), img: !!document.querySelector('#inicio figure img[alt]'), corners: [...document.querySelectorAll('#inicio p.eyebrow')].map(e => e.textContent) }));
    check('B7 hero: LÉAME único titular, foto del teléfono, esquinas, sin frase cursiva ni sello', heroT.h1 === 'LÉAME' && !heroT.tag && !heroT.stamp && heroT.img && heroT.corners.join('|') === 'Creative Studio|Querétaro|Branding y marketing', JSON.stringify(heroT));
    // B8 hueco hero → servicios
    await p.evaluate(() => scrollTo(0, 0)); await wait(p, 600);
    const gap = await p.evaluate(() => {
      const ctas = [...document.querySelectorAll('#inicio a')].map(e => e.getBoundingClientRect().bottom + scrollY);
      const meta = document.querySelector('#inicio > div:last-child').getBoundingClientRect().bottom + scrollY;
      const label = document.querySelector('#presentacion p.eyebrow').getBoundingClientRect().top + scrollY; // la sección que sigue al hero
      return { ctaToLabel: Math.round(label - Math.max(...ctas)), metaToLabel: Math.round(label - meta) };
    });
    check('B8 pausa hero→Presentación recortada', gap.metaToLabel < 200, `fin del hero → rótulo de Presentación: ${gap.metaToLabel}px (antes ≈300)`);
    // B9
    await p.locator('#contacto').scrollIntoViewIfNeeded(); await wait(p, 1500);
    const align = await p.evaluate(() => {
      const t = document.querySelector('#contacto-title').getBoundingClientRect().bottom;
      const d = document.querySelector('#contacto a[href*="ig.me"]').closest('[data-reveal]').parentElement.getBoundingClientRect().bottom;
      return Math.round(d - t);
    });
    check('B9 texto y botón alineados con la base del título', Math.abs(align) <= 24, `diferencia ${align}px`);
    // Nuevos detalles
    const nd = await p.evaluate(() => ({
      current: document.querySelector('header nav a[aria-current="location"]')?.textContent,
      time: [...document.querySelectorAll('time')].map(t => t.textContent),
      sr: document.querySelector('footer time')?.parentElement?.textContent,
      mark: (() => { const e = document.querySelector('[data-footer-mark]'); return e.scrollWidth <= e.parentElement.clientWidth + 1; })(),
      progress: document.querySelector('header [class*="origin-left"][style*="scaleX"]')?.style.transform,
    }));
    check('N1 navegación marca la sección actual', nd.current === 'Contacto', `aria-current → ${nd.current}`);
    check('N2 hora local solo en el pie (sin reloj en el hero)', nd.time.length === 1 && nd.time.every(t => /^\d{2}:\d{2}$/.test(t)), `${nd.time.join(', ')} · lector: "${nd.sr}"`);
    check('N3 nombre del pie cabe sin desbordar', nd.mark);
    check('N4 hilo de progreso avanza', /scaleX\(0\.[5-9]|scaleX\(1/.test(nd.progress || ''), nd.progress);
    // B10
    const foot = await p.$eval('footer', f => f.innerText);
    check('B10 sin "Think different"', !/different/i.test(foot), foot.split('\n').filter(Boolean).slice(0, 3).join(' / '));
    // C11
    const marks = await p.evaluate(() => ({ romanos: document.querySelectorAll('section p.eyebrow span.font-display').length, numeros: [...document.querySelectorAll('#servicios span, #proceso li > span')].filter(e => /^\s*0?\d\s*$/.test(e.textContent)).length, puntos: (document.body.innerText.match(/ · |·/g) || []).length }));
    check('C11 sin numeración de secciones (I–V, 01–05) ni puntos separadores', marks.romanos === 0 && marks.numeros === 0 && marks.puntos === 0, JSON.stringify(marks));
    // C12
    const hb = await p.locator('header a.rounded-full[href="#chat"]').boundingBox();
    await p.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await p.mouse.move(hb.x + hb.width - 2, hb.y + hb.height - 2, { steps: 4 }); await wait(p, 400);
    const hdr = await p.evaluate(() => { const a = document.querySelector('header a.rounded-full[href="#chat"]'); return { roll: a.querySelectorAll('span[aria-hidden]').length, transform: getComputedStyle(a).transform, press: a.className.includes('active:scale-[0.97]'), h: a.getBoundingClientRect().height }; });
    await p.mouse.move(5, 400);
    check('C12 "Cotizar" de cabecera: sin magnetismo ni texto rodante, se hunde al presionar', hdr.roll === 0 && hdr.transform === 'none' && hdr.press, JSON.stringify(hdr));
    // D14 cinta: siempre en movimiento, sin botón de pausa, y reacciona al scroll
    const trackX = () => p.$eval('[data-marquee-track]', e => new DOMMatrix(getComputedStyle(e).transform).m41);
    await p.evaluate(() => { const t = document.querySelector('[data-marquee-track]'); window.__leameLenis.scrollTo(t.getBoundingClientRect().top + scrollY - innerHeight / 2, { immediate: true }); }); await wait(p, 900);
    await p.mouse.move(700, await p.$eval('[data-marquee-track]', e => e.getBoundingClientRect().top + 30));
    const x0 = await trackX(); await wait(p, 1000); const x1 = await trackX();
    await p.mouse.move(5, 5); await wait(p, 300);
    const z0 = await trackX(); await wait(p, 1000); const z1 = await trackX();
    await p.mouse.wheel(0, -500); await wait(p, 250); const x2 = await trackX(); await wait(p, 250); const x3 = await trackX();
    check('D14 cinta: se detiene con el cursor encima (WCAG 2.2.2) y sigue al quitarlo', Math.abs(x1 - x0) < 1 && Math.abs(z1 - z0) > 2, `encima ${Math.round(x0)}→${Math.round(x1)}px · fuera ${Math.round(z0)}→${Math.round(z1)}px en 1 s`);
    check('D14 la cinta cambia de sentido al subir', x3 > x2, `${Math.round(x2)}→${Math.round(x3)}px al subir`);
    // D16 placeholder
    const ph = await p.$eval('#chat-input', i => getComputedStyle(i, '::placeholder').color);
    const fg = await p.evaluate(c => { const cv = document.createElement('canvas'); cv.width = cv.height = 1; const x = cv.getContext('2d'); x.fillStyle = '#fbf8f4'; x.fillRect(0, 0, 1, 1); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3); }, ph);
    const papel = [251, 248, 244];
    const r = ratio(fg, papel);
    check('D16 placeholder ≥ 4.5:1', r && r >= 4.5, `${ph} → ${r ? r.toFixed(2) : '?'}:1`);
    // D17 tags 12px
    const tag = await p.$eval('#servicios ol li ul li', e => getComputedStyle(e).fontSize);
    check('D17 etiquetas de servicio a 12px', tag === '12px', tag);
    // Teclado: foco visible en todo lo enfocable
    await p.evaluate(() => scrollTo(0, 0)); await wait(p, 300);
    await p.mouse.click(700, 5).catch(() => {});
    let noOutline = [], seen = 0;
    for (let i = 0; i < 45; i++) {
      await p.keyboard.press('Tab');
      const info = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body || e.tagName === 'NEXTJS-PORTAL') return null; const s = getComputedStyle(e); return { t: (e.innerText || e.getAttribute('aria-label') || e.id || e.tagName).trim().slice(0, 24), o: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 }; });
      if (!info) continue; seen++;
      if (!info.o) noOutline.push(info.t);
    }
    check('D18 foco visible al tabular (45 tabs)', noOutline.length === 0, `${seen} elementos, sin contorno: ${noOutline.join(', ') || 'ninguno'}`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check('D18 sin scroll horizontal (1440)', sw <= 0, `${sw}px`);
    allErrors.push(...p._errors);
    await p.context().close();
  }

  /* ---------- Celular 390, táctil ---------- */
  {
    const p = await newPage(b, 390, 844, { hasTouch: true, isMobile: true });
    // A2 menú
    const btn = p.locator('header button[aria-controls="menu-movil"]');
    check('A2 botón "Menú" visible en celular', await btn.isVisible());
    await btn.tap(); await wait(p, 500);
    const st = await p.evaluate(() => ({ exp: document.querySelector('[aria-controls="menu-movil"]').getAttribute('aria-expanded'), dlg: !!document.querySelector('#menu-movil[role=dialog][aria-modal=true]'), lock: document.documentElement.style.overflow, focus: document.activeElement?.closest('#menu-movil') ? document.activeElement.innerText.split('\n')[0] : document.activeElement?.tagName }));
    check('A2 abre: aria-expanded, diálogo, scroll bloqueado, foco dentro', st.exp === 'true' && st.dlg && st.lock === 'hidden' && st.focus === 'Servicios', JSON.stringify(st));
    const yBefore = await p.evaluate(() => scrollY);
    await p.mouse.wheel(0, 600); await wait(p, 400);
    const yAfter = await p.evaluate(() => scrollY);
    check('A2 el fondo no se desplaza con el menú abierto', yAfter === yBefore, `${yBefore}→${yAfter}`);
    // trampa de foco
    const ring = [];
    for (let i = 0; i < 8; i++) { await p.keyboard.press('Tab'); ring.push(await p.evaluate(() => document.activeElement.closest('#menu-movil') || document.activeElement.getAttribute('aria-controls') === 'menu-movil')); }
    await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Shift+Tab');
    ring.push(await p.evaluate(() => !!(document.activeElement.closest('#menu-movil') || document.activeElement.getAttribute('aria-controls') === 'menu-movil')));
    check('A2 atrapa el foco (Tab y Shift+Tab)', ring.every(Boolean), `${ring.filter(Boolean).length}/${ring.length} dentro`);
    await p.keyboard.press('Escape'); await wait(p, 500);
    const esc = await p.evaluate(() => ({ exp: document.querySelector('[aria-controls="menu-movil"]').getAttribute('aria-expanded'), back: document.activeElement.getAttribute('aria-controls'), lock: document.documentElement.style.overflow }));
    check('A2 Escape cierra y devuelve el foco', esc.exp === 'false' && esc.back === 'menu-movil' && esc.lock === '', JSON.stringify(esc));
    await btn.tap(); await wait(p, 500);
    await p.touchscreen.tap(195, 780); await wait(p, 500);
    check('A2 tocar fuera cierra', (await btn.getAttribute('aria-expanded')) === 'false');
    await btn.tap(); await wait(p, 500);
    await p.locator('#menu-movil a', { hasText: 'Proceso' }).tap(); await wait(p, 2300);
    const nav = await p.evaluate(() => ({ exp: document.querySelector('[aria-controls="menu-movil"]').getAttribute('aria-expanded'), top: Math.round(document.getElementById('proceso').getBoundingClientRect().top) }));
    check('A2 elegir un enlace cierra y navega', nav.exp === 'false' && Math.abs(nav.top) < 40, JSON.stringify(nav));
    // A1 táctil
    const svcChip = p.locator('[aria-label="Respuestas rápidas"] button', { hasText: 'Servicios' });
    await svcChip.scrollIntoViewIfNeeded(); await wait(p, 1600);
    const y0 = await p.evaluate(() => scrollY);
    const cb = await svcChip.boundingBox();
    await p.touchscreen.tap(cb.x + cb.width / 2, cb.y + cb.height / 2); await wait(p, 1600);
    const r1 = await p.evaluate(() => ({ a: document.activeElement.id, y: scrollY }));
    check('A1 foco al campo tras botón rápido (táctil, 390)', r1.a === 'chat-input' && Math.abs(r1.y - y0) < 3, `activo=${r1.a} scroll ${y0}→${r1.y}`);
    // A4 alto inicial (página nueva)
    // D15 áreas táctiles
    const t = await p.evaluate(() => {
      const sel = { 'botones rápidos': '[aria-label="Respuestas rápidas"] button', 'Cotizar cabecera': 'header a.rounded-full[href="#conversemos"]', 'Menú': 'header button[aria-controls]', 'Cotizar servicios': '#servicios a[aria-label^="Cotizar"]', 'enlaces contacto': '#contacto dl a', 'enlaces pie': 'footer a', 'enviar chat': 'button[type=submit]' };
      const out = {};
      for (const [k, s] of Object.entries(sel)) out[k] = Math.min(...[...document.querySelectorAll(s)].filter(e => e.offsetParent !== null).map(e => Math.round(e.getBoundingClientRect().height)));
      return out;
    });
    const bad = Object.entries(t).filter(([, v]) => v < 44);
    check('D15 áreas táctiles ≥ 44px', bad.length === 0, Object.entries(t).map(([k, v]) => `${k} ${v}`).join(', '));
    const logo = await p.$eval('header a[href="#inicio"] span span:last-child', e => getComputedStyle(e).fontSize);
    check('D17 "Creative Studio" del logo ≥ 10px en celular', parseFloat(logo) >= 10, logo);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check('D18 sin scroll horizontal (390)', sw <= 0, `${sw}px`);
    allErrors.push(...p._errors);
    await p.context().close();
    const p2 = await newPage(b, 390, 844, { hasTouch: true, isMobile: true });
    const h = await p2.$eval('[data-lenis-prevent]', e => Math.round(e.getBoundingClientRect().height));
    const chipsBelow = await p2.evaluate(() => { const g = document.querySelector('[aria-label="Respuestas rápidas"]').getBoundingClientRect(); const m = document.querySelector('[role=log] li').getBoundingClientRect(); return g.top > m.bottom; });
    check('A4 chat compacto al inicio, botones bajo el saludo', h <= 380 && chipsBelow, `alto inicial ${h}px (antes 420 fijo)`);
    allErrors.push(...p2._errors);
    await p2.context().close();
  }

  /* ---------- Tablet 768 ---------- */
  {
    const p = await newPage(b, 768, 1024, { hasTouch: true });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const menu = await p.locator('header button[aria-controls="menu-movil"]').isVisible();
    const nav = await p.locator('header nav[aria-label="Principal"]').isVisible();
    check('D18 sin scroll horizontal (768) y navegación visible', sw <= 0 && nav && !menu, `${sw}px, nav=${nav}, menú=${menu}`);
    allErrors.push(...p._errors);
    await p.context().close();
  }

  /* ---------- Reducir movimiento y sin JS ---------- */
  for (const [name, opt] of [['reducir movimiento', { reducedMotion: 'reduce' }], ['sin JavaScript', { javaScriptEnabled: false }]]) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, ...opt });
    const p = await ctx.newPage();
    await p.goto(URL, { waitUntil: 'load' }); await wait(p, 3500);
    // Recorre la página (con "reducir movimiento" los bloques aparecen con un fundido al llegar).
    for (let y = 0; y < 20000; y += 500) { await p.mouse.wheel(0, 500); await wait(p, 60); }
    await wait(p, 1800);
    const r = await p.evaluate(() => {
      const els = [...document.querySelectorAll('[data-hero-reveal],[data-hero-word],[data-reveal],[data-word]')];
      const hidden = els.filter(e => { const s = getComputedStyle(e); return +s.opacity < .99 || (s.transform !== 'none' && s.transform !== 'matrix(1, 0, 0, 1, 0, 0)'); }).length;
      const mq = document.querySelector('[data-marquee-track]'); const an = mq ? getComputedStyle(mq).transform : '';
      const btn = document.querySelector('button[aria-pressed]'); const bVis = btn ? btn.offsetParent !== null : false;
      return { hidden, an, bVis };
    });
    check(`D18 todo visible con ${name}`, r.hidden === 0, `ocultos=${r.hidden}`);
    if (name === 'reducir movimiento') check('D14 cinta quieta con reducir movimiento', (r.an === 'none' || r.an === 'matrix(1, 0, 0, 1, 0, 0)'), `transform=${r.an}`);
    await ctx.close();
  }

  check('E sin errores en consola', allErrors.length === 0, allErrors.slice(0, 3).join(' | '));
  for (const r of results) console.log(`${r.ok ? 'PASA ' : 'FALLA'}  ${r.id}${r.detail ? '  — ' + r.detail : ''}`);
  console.log(`\n${results.filter(r => r.ok).length}/${results.length} pasan`);
  await b.close();
})();
