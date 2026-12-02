(function () {
  'use strict';

  var C = window.CONTENT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------------- idioma ---------------- */
  var lang = 'pt';
  try {
    var saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') lang = saved;
  } catch (e) { /* sem armazenamento, segue em português */ }
  var fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'pt' || fromUrl === 'en') lang = fromUrl;

  function t(key) { return C.ui[lang][key] || key; }

  function applyLang() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-jiggle]').forEach(jiggle);
    renderLead();
    renderPanel();
    renderStack();
    renderFolds();
    renderLinks();
    startDoing();
  }

  function toggleLang() {
    lang = lang === 'pt' ? 'en' : 'pt';
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignora */ }
    applyLang();
  }

  /* ---------------- letras que dançam no hover ---------------- */
  function jiggle(el) {
    var text = el.textContent;
    el.textContent = '';
    el.setAttribute('aria-label', text);
    var letters = [];
    var box = document.createElement('span');
    box.className = 'jig';
    el.appendChild(box);
    text.split(' ').forEach(function (word, i) {
      if (i) box.appendChild(document.createTextNode(' '));
      var w = document.createElement('span');
      w.className = 'word';
      w.setAttribute('aria-hidden', 'true');
      word.split('').forEach(function (ch) {
        var s = document.createElement('span');
        s.className = 'letter';
        s.textContent = ch;
        w.appendChild(s);
        letters.push(s);
      });
      box.appendChild(w);
    });
    if (reduced) return;
    var tl = gsap.timeline({ paused: true });
    tl.to(letters, {
      rotation: function () { return gsap.utils.random(-15, 15); },
      scale: function () { return gsap.utils.random(1.12, 1.35); },
      duration: 0.25, ease: 'power2.out', stagger: { amount: 0.25 }
    }).to(letters, {
      rotation: 0, scale: 1, duration: 0.25, ease: 'elastic.out(1, 0.8)', stagger: { amount: 0.25 }
    });
    el.onmouseenter = function () { tl.restart(); };
  }

  /* ---------------- mascote ---------------- */
  var orbCount = 0;
  function buildOrb(el) {
    var id = 'orb' + (orbCount++);
    el.innerHTML =
      '<svg viewBox="0 0 100 100" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 'a" x1=".3" y1="0" x2=".62" y2="1"><stop offset="0" stop-color="#86f52f"/><stop offset=".42" stop-color="#22e36b"/><stop offset=".78" stop-color="#06281b"/><stop offset="1" stop-color="#030303"/></linearGradient>' +
      '<radialGradient id="' + id + 'b" cx=".9" cy=".4" r=".52"><stop offset="0" stop-color="#19ffe1"/><stop offset="1" stop-color="#19ffe1" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + 'c" cx=".1" cy=".52" r=".44"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="' + id + 'k"><circle cx="50" cy="50" r="50"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + 'k)"><rect width="100" height="100" fill="url(#' + id + 'a)"/><rect width="100" height="100" fill="url(#' + id + 'b)"/><rect width="100" height="100" fill="url(#' + id + 'c)"/></g>' +
      '<g class="orb-face"><g class="orb-eyes">' +
      '<ellipse class="orb-eye" cx="44" cy="31" rx="8" ry="8.5" fill="#f1fff8"/>' +
      '<ellipse class="orb-eye" cx="62" cy="30" rx="8" ry="8.5" fill="#f1fff8"/></g>' +
      '<path d="M27 45 Q52 64 78 43" fill="none" stroke="#f4fff8" stroke-width="5.5" stroke-linecap="round"/>' +
      '</g></svg>';
    el.addEventListener('click', function () {
      el.classList.remove('is-squish');
      void el.offsetWidth;
      el.classList.add('is-squish');
    });
  }
  var orbs = $$('[data-orb]');
  orbs.forEach(buildOrb);

  // O rosto acompanha o cursor.
  if (!reduced) {
    window.addEventListener('pointermove', function (e) {
      orbs.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (!r.width) return;
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        var d = Math.hypot(dx, dy) || 1;
        var pull = Math.min(1, d / 320);
        var x = (dx / d) * pull, y = (dy / d) * pull;
        el.querySelector('.orb-face').style.transform = 'translate(' + (x * 7).toFixed(2) + 'px,' + (y * 6).toFixed(2) + 'px)';
        el.querySelector('.orb-eyes').style.transform = 'translate(' + (x * 3).toFixed(2) + 'px,' + (y * 2.5).toFixed(2) + 'px)';
      });
    }, { passive: true });
  }

  /* ---------------- intro ---------------- */
  // A intro roda sozinha e abre o site no fim. Clique ou tecla pula direto.
  var loader = $('#loader'), entered = false, introTl = null;
  // A página sempre começa no topo: o navegador não restaura a rolagem anterior ao recarregar.
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (error) { /* sem suporte */ }
  function toTop() { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; }
  toTop();
  window.addEventListener('pageshow', toTop);

  function revealSite() {
    toTop();
    document.body.classList.remove('is-locked');
    renderPanel();   // a conversa e a palavra manuscrita começam do zero quando o site aparece
    startDoing();
    // o recado do GitHub se escreve uma vez só, depois que a página assenta
    setTimeout(function () { $('#scribble').classList.add('go'); }, reduced ? 0 : 1900);
    if (reduced) return;
    gsap.fromTo('.col > *:not(.who)', { opacity: 0, y: 34, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', stagger: 0.07, delay: 0.25, clearProps: 'opacity,transform,filter' });
    gsap.fromTo('.dock', { yPercent: 160 }, { yPercent: 0, duration: 0.8, ease: 'back.out(1.6)', delay: 0.9, clearProps: 'transform' });
  }
  function enterSite() {
    toTop();
    if (entered) return;
    entered = true;
    if (introTl) introTl.kill();
    var photo = $('.who-photo');
    if (reduced) { loader.hidden = true; revealSite(); return; }
    var orb = $('#loader-orb'), r = orb.getBoundingClientRect();
    var shown = parseFloat(getComputedStyle(orb).opacity) > 0.5 && r.width > 40;
    var cx = shown ? r.left + r.width / 2 : window.innerWidth / 2;
    var cy = shown ? r.top + r.height / 2 : window.innerHeight / 2;
    var at = ' at ' + cx.toFixed(0) + 'px ' + cy.toFixed(0) + 'px)';
    var far = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 40;

    // A foto da intro voa até o lugar da foto de perfil na página.
    var to = photo.getBoundingClientRect();
    var flyer = el('img', 'flyer');
    flyer.src = photo.src; flyer.alt = '';
    document.body.appendChild(flyer);
    gsap.set(flyer, { x: cx - 44, y: cy - 44, scale: shown ? 1 : 0.2, opacity: shown ? 1 : 0 });
    gsap.set(orb, { opacity: 0 });
    photo.style.visibility = 'hidden';

    gsap.timeline({ onComplete: function () { loader.hidden = true; photo.style.visibility = ''; flyer.remove(); } })
      .to('.loader-text, .loader-say', { opacity: 0, y: -10, duration: 0.3, ease: 'power2.in' }, 0)
      .to(flyer, { scale: 1.14, opacity: 1, duration: 0.3, ease: 'power2.out' }, 0)
      .add(revealSite, 0.3)
      .fromTo(loader, { clipPath: 'circle(' + far.toFixed(0) + 'px' + at }, { clipPath: 'circle(0px' + at, duration: 0.95, ease: 'expo.inOut' }, 0.3)
      .to(flyer, { x: to.left, y: to.top, scale: 1, duration: 1.05, ease: 'expo.inOut' }, 0.3);
  }
  function playIntro() {
    var lines = $$('.loader-text .line');
    if (reduced) { enterSite(); return; }
    introTl = gsap.timeline({ onComplete: enterSite })
      .fromTo('#say-1', { opacity: 0, scale: 0.4, xPercent: -50, yPercent: -50 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2.2)' }, 0.25)
      .to('#say-1', { opacity: 0, scale: 1.25, duration: 0.2, ease: 'power2.in' }, 1.0)
      .fromTo('#say-2', { opacity: 0, scale: 0.6, xPercent: -50, yPercent: -50 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 1.2)
      .to('#say-2', { opacity: 0, scale: 0.2, duration: 0.25, ease: 'power2.in' }, 2.15)
      .fromTo('#loader-orb', { opacity: 0, scale: 0, rotation: -120 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.55)' }, 2.3)
      .to(lines, { opacity: 1, duration: 0.5, ease: 'power1.out', stagger: 0.12 }, 2.7)
      .to({}, { duration: 1.25 });
  }
  loader.addEventListener('click', enterSite);
  window.addEventListener('keydown', function (e) { if (!entered && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) enterSite(); });
  $('#lang').addEventListener('click', toggleLang);

  /* ---------------- utilidades ---------------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduced ? 0 : ms); }); };

  /* ---------------- palavra que se escreve sozinha ---------------- */
  // A palavra é desenhada traço por traço, como caneta no papel, fica parada e some.
  var SVGNS = 'http://www.w3.org/2000/svg';
  function penWord(word) {
    var x = 0, strokes = [];
    word.split('').forEach(function (ch) {
      if (ch === ' ') { x += 11; return; }
      var g = window.HAND[{ 'ç': 'c', 'ã': 'a', 'á': 'a', 'é': 'e', 'ê': 'e', 'í': 'i', 'ó': 'o', 'õ': 'o', 'ú': 'u' }[ch] || ch];
      if (!g) return;
      x -= g.l;
      g.s.forEach(function (st) {
        var pts = [];
        for (var i = 0; i < st.length; i += 2) pts.push([st[i] + x, st[i + 1]]);
        strokes.push(pts);
      });
      if (ch === 'ç') strokes.push([[x + 0.5, 9.5], [x - 0.1, 11.5], [x + 2.1, 12.6], [x + 1.7, 14.6], [x - 1.1, 15.2]]);
      x += g.r;
    });
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '-3 -15 ' + (x + 6).toFixed(1) + ' 39');
    svg.setAttribute('aria-hidden', 'true');
    var paths = strokes.map(function (pts) {
      var d;
      if (pts.length === 1) d = 'M' + pts[0][0] + ' ' + pts[0][1] + 'l.01 0';
      else {
        // suaviza a linha: passa pelos pontos médios com curvas
        d = 'M' + pts[0][0] + ' ' + pts[0][1];
        for (var i = 1; i < pts.length - 1; i++) {
          var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
          d += 'Q' + pts[i][0] + ' ' + pts[i][1] + ' ' + mx.toFixed(2) + ' ' + my.toFixed(2);
        }
        d += 'L' + pts[pts.length - 1][0] + ' ' + pts[pts.length - 1][1];
      }
      var p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
      return p;
    });
    return { svg: svg, paths: paths, chars: word.replace(/ /g, '').length };
  }
  var doingRun = 0;
  function startDoing() {
    var box = $('#doing'), words = C.doing, run = ++doingRun, i = 0;
    box.textContent = '';
    (function next() {
      if (run !== doingRun) return;
      var w = words[i % words.length];
      i++;
      var pen = penWord(w[lang]);
      pen.svg.style.setProperty('--doing-light', w.color[0]);
      pen.svg.style.setProperty('--doing-dark', w.color[1]);
      box.textContent = '';
      box.appendChild(pen.svg);
      box.setAttribute('aria-label', w[lang]);
      if (reduced) return;
      var lens = pen.paths.map(function (p) { return Math.max(p.getTotalLength(), 0.01); });
      var total = lens.reduce(function (a, c) { return a + c; }, 0);
      var writeMs = 1150 + 45 * pen.chars, t = 0;
      pen.paths.forEach(function (p, k) {
        var dur = Math.max(70, writeMs * lens[k] / total);
        p.style.strokeDasharray = lens[k] + ' ' + (lens[k] + 2);
        p.style.strokeDashoffset = lens[k];
        p.style.opacity = 0;   // sem isso, a ponta redonda do traço aparece antes da hora
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1, delay: t, fill: 'forwards' });
        p.animate([{ strokeDashoffset: lens[k] }, { strokeDashoffset: 0 }],
          { duration: dur, delay: t, fill: 'forwards', easing: 'cubic-bezier(.4, 0, .5, 1)' });
        t += dur;
      });
      wait(t + 2400).then(function () {
        if (run !== doingRun) return;
        pen.svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });
        return wait(420).then(next);
      });
    })();
  }

  /* ---------------- parágrafo com ícones ---------------- */
  function renderLead() {
    var p = $('#lead');
    p.textContent = '';
    C.intro[lang].split(/(\{\w+\})/).forEach(function (part) {
      var m = /^\{(\w+)\}$/.exec(part);
      if (!m) { p.appendChild(document.createTextNode(part)); return; }
      var k = C.marks[m[1]], s = el('span', 'mk'), ic;
      if (k.img) { ic = el('img'); ic.src = k.img; ic.alt = ''; }
      else if (k.emoji) { ic = el('img', 'emo'); ic.src = 'icons/emoji/' + k.emoji + '_3d.png'; ic.alt = ''; }
      else { ic = el('i', '', k.letter); ic.style.background = k.color; }
      s.appendChild(ic);
      s.appendChild(document.createTextNode(k.name));
      p.appendChild(s);
    });
  }

  /* ---------------- painel do topo: conversa em laço ---------------- */
  var panelRun = 0;
  function renderPanel() {
    var box = $('#panel'), query = new URLSearchParams(location.search);
    var version = coverPick || query.get('capa');
    if (query.get('capas') === '') version = box.getAttribute('data-cover-preview') || version;
    window.Cover.destroy();
    window.Cover.mount(box, { lang: lang, version: version, reduced: reduced });
  }

  /* ---------------- três números ---------------- */
  function renderStack() {
    var box = $('#stats');
    box.textContent = '';
    C.stats.forEach(function (st) {
      var k = C.marks[st.mark], cell = el('div', 'stat');
      cell.appendChild(el('dt', '', st.big[lang]));
      var dd = el('dd'), im = el('img');
      im.src = k.img; im.alt = '';
      dd.appendChild(document.createTextNode(st.text[lang]));
      var who = el('span', 'stat-who');
      who.appendChild(im);
      who.appendChild(document.createTextNode(k.name));
      dd.appendChild(who);
      cell.appendChild(dd);
      box.appendChild(cell);
    });
  }

  /* ---------------- seções que abrem ---------------- */
  function techChips(list) {
    var chips = el('div', 'chips');
    list.forEach(function (x) {
      var chip = el('span'), file = C.techIcons[x];
      if (file) { var im = el('img'); im.src = 'icons/tech/' + file + '.svg'; im.alt = ''; chip.appendChild(im); }
      chip.appendChild(document.createTextNode(x));
      chips.appendChild(chip);
    });
    return chips;
  }
  var tx = function (v) { return typeof v === 'string' ? v : v[lang]; };
  var ARROW = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4"/></svg>';
  var PLAY = '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3.2 1.9v8.2a.5.5 0 0 0 .76.43l6.6-4.1a.5.5 0 0 0 0-.86l-6.6-4.1a.5.5 0 0 0-.76.43z"/></svg>';
  var coverPick = null;

  // Toca no painel do topo a demonstração do produto escolhido.
  function playCover(version) {
    coverPick = String(version);
    renderPanel();
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
  function productIcon(p, cls) {
    var mark = p.key && C.marks[p.key];
    if (mark && mark.img) { var im = el('img', cls); im.src = mark.img; im.alt = ''; return im; }
    return el('span', cls + ' mono-ico', p.name.charAt(0));
  }
  function siteLink(link, cls) {
    var a = el('a', cls);
    a.href = link; a.target = '_blank'; a.rel = 'noopener';
    a.appendChild(document.createTextNode(/github\.com/.test(link) ? t('open.link') : link.replace(/^https?:\/\//, '').replace(/\/$/, '')));
    a.insertAdjacentHTML('beforeend', ARROW);
    return a;
  }
  function demoButton(version, cls) {
    var b = el('button', cls);
    b.type = 'button';
    b.innerHTML = PLAY;
    b.appendChild(document.createTextNode(t('card.demo')));
    b.addEventListener('click', function () { playCover(version); });
    return b;
  }
  function actions(p, small) {
    if (!p.cover && !p.link) return null;
    var row = el('div', small ? 'row-actions' : 'pcard-actions');
    if (p.cover) row.appendChild(demoButton(p.cover, small ? 'act act-demo' : 'btn-demo'));
    if (p.link) row.appendChild(siteLink(p.link, small ? 'act' : 'btn-site'));
    return row;
  }
  var CHEVRON = '<svg class="stack-panel__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
  var SECTION_EMOJI = {
    products: '🛠️',
    build: '💻',
    path: '📝',
    security: '🛡️',
    open: '🛠️',
    tools: '🧰',
    school: '🎓'
  };
  var deckTimer = null;

  function sectionTitle(tag, cls, key) {
    var h = el(tag, cls);
    var emoji = el('span', 'stack-emoji', SECTION_EMOJI[key]);
    emoji.setAttribute('aria-hidden', 'true');
    h.appendChild(emoji);
    h.appendChild(document.createTextNode(t('sec.' + key)));
    return h;
  }
  function logo(p, small) {
    var mark = p.key && C.marks[p.key];
    if (mark && mark.img) { var im = el('img', 'stack-logo'); im.src = mark.img; im.alt = ''; return im; }
    var box = el('span', 'stack-logo stack-logo--framed', small ? '' : p.name.charAt(0));
    if (small) box.textContent = p.name.charAt(0);
    return box;
  }
  function entryLink(name, link) {
    if (!link) return el('span', 'stack-entry__title', name);
    var a = el('a', 'home-link stack-entry__title', name);
    a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  // Cartão do baralho: um destaque por vez.
  function slide(o) {
    var li = el('li', 'stack-slide stack-card');
    var bar = el('div', 'stack-card__bar');
    bar.appendChild(sectionTitle('span', 'stack-card__title', o.section));
    li.appendChild(bar);
    var sheet = el('div', 'stack-card__sheet'), meta = el('p', 'stack-slide__meta');
    if (o.logo) meta.appendChild(o.logo);
    meta.appendChild(document.createTextNode(o.meta));
    sheet.appendChild(meta);
    var title = o.link ? el('a', 'home-link stack-slide__title', o.name) : el('span', 'stack-slide__title', o.name);
    if (o.link) { title.href = o.link; title.target = '_blank'; title.rel = 'noopener noreferrer'; }
    sheet.appendChild(title);
    sheet.appendChild(el('p', 'stack-slide__desc', o.text));
    var foot = el('div', 'stack-card__foot');
    if (o.cover) {
      var demo = el('button', 'home-link stack-card__more', t('card.demo'));
      demo.type = 'button';
      demo.addEventListener('click', function () { playCover(o.cover); });
      foot.appendChild(demo);
    } else if (o.link) {
      var more = el('a', 'home-link stack-card__more', /github\.com/.test(o.link) ? t('open.link') : o.link.replace(/^https?:\/\//, '').replace(/\/$/, ''));
      more.href = o.link; more.target = '_blank'; more.rel = 'noopener noreferrer';
      foot.appendChild(more);
    } else foot.appendChild(el('span', 'stack-card__more', o.foot || ''));
    sheet.appendChild(foot);
    li.appendChild(sheet);
    return li;
  }
  // Baralho: três camadas visíveis, troca sozinho a cada 4 s, pausa com o ponteiro ou o foco em cima.
  function deck(slides) {
    var sec = el('section', 'stack-deck is-live'), wrap = el('ul', 'stack-swiper__wrapper');
    sec.tabIndex = 0;
    sec.setAttribute('aria-roledescription', 'carousel');
    slides.forEach(function (s) { wrap.appendChild(s); });
    sec.appendChild(wrap);
    var active = 0, paused = false, n = slides.length;
    var POSE = [
      'transform: translate3d(0,0,0) scale(1); opacity: 1;',
      'transform: translate3d(0,6px,0) scale(.96); opacity: 1;',
      'transform: translate3d(0,12px,0) scale(.92); opacity: .75;'
    ];
    function place() {
      slides.forEach(function (s, i) {
        var depth = (i - active + n) % n, shown = depth < 3;
        s.style.cssText = (shown ? POSE[depth] : 'transform: translate3d(0,12px,0) scale(.88); opacity: 0;') +
          ' z-index: ' + (n - depth) + '; visibility: ' + (shown ? 'visible' : 'hidden') + ';';
        s.classList.toggle('is-active', depth === 0);
        if (depth === 0) { s.removeAttribute('inert'); s.removeAttribute('aria-hidden'); }
        else { s.setAttribute('inert', ''); s.setAttribute('aria-hidden', 'true'); }
      });
    }
    function go(step) { active = (active + step + n) % n; place(); }
    place();
    sec.addEventListener('mouseenter', function () { paused = true; });
    sec.addEventListener('mouseleave', function () { paused = false; });
    sec.addEventListener('focusin', function () { paused = true; });
    sec.addEventListener('focusout', function () { paused = false; });
    sec.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    });
    if (deckTimer) clearInterval(deckTimer);
    if (!reduced && n > 1) deckTimer = setInterval(function () { if (!paused && !document.hidden) go(1); }, 4000);
    return sec;
  }
  function panel(key, body) {
    var d = el('details', 'stack-panel'), sum = el('summary', 'stack-panel__summary');
    sum.appendChild(sectionTitle('h2', 'stack-panel__title', key));
    sum.insertAdjacentHTML('beforeend', CHEVRON);
    d.appendChild(sum);
    var wrap = el('div', 'stack-panel__body');
    wrap.appendChild(body);
    d.appendChild(wrap);
    // Abre e fecha com animação de altura, em vez do salto padrão do <details>.
    var running = null;
    function animate(opening) {
      if (running) running.cancel();
      var full = wrap.scrollHeight;
      wrap.style.overflow = 'hidden';
      running = wrap.animate(
        opening ? [{ height: '0px', opacity: 0 }, { height: full + 'px', opacity: 1 }]
                : [{ height: wrap.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: opening ? 340 : 260, easing: 'cubic-bezier(.23, 1, .32, 1)' }
      );
      running.onfinish = function () {
        running = null;
        wrap.style.overflow = '';
        if (!opening) { d.open = false; d.classList.remove('is-closing'); }
      };
    }
    sum.addEventListener('click', function (e) {
      if (reduced || !wrap.animate) return;   // sem animação: comportamento nativo
      e.preventDefault();
      if (d.open && !d.classList.contains('is-closing')) { d.classList.add('is-closing'); animate(false); }
      else { d.classList.remove('is-closing'); d.open = true; animate(true); }
    });
    return d;
  }
  function sheetList(items) {
    var ul = el('ul', 'stack-panel__sheet');
    items.forEach(function (i) { ul.appendChild(i); });
    return ul;
  }
  function richEntry(o) {
    var li = el('li', 'stack-entry stack-entry--rich');
    if (o.logo) li.appendChild(o.logo);
    var body = el('span', 'stack-entry__body');
    body.appendChild(entryLink(o.name, o.link));
    if (o.text) body.appendChild(el('span', 'stack-entry__desc', o.text));
    li.appendChild(body);
    if (o.meta) li.appendChild(el('span', 'stack-entry__meta', o.meta));
    return li;
  }
  function renderFolds() {
    var root = $('#folds');
    root.textContent = '';
    root.className = 'stack-home';

    var slides = [];
    C.products.forEach(function (p) {
      slides.push(slide({ section: 'products', logo: logo(p, true), meta: tx(p.when), name: p.name, link: p.link, text: p.text[lang], cover: p.cover }));
    });
    C.security.forEach(function (p) {
      slides.push(slide({ section: 'security', meta: (p.tag ? p.tag[lang] + ' · ' : '') + tx(p.when), name: tx(p.name), text: p.text[lang] }));
    });
    C.open.forEach(function (p) {
      slides.push(slide({ section: 'open', meta: tx(p.when), name: p.name, link: p.link, text: p.text[lang] }));
    });
    root.appendChild(deck(slides));

    var panels = el('div', 'stack-panels');
    panels.appendChild(panel('products', sheetList(C.products.map(function (p) {
      // texto completo e, numa segunda linha, as tecnologias
      var entry = richEntry({ logo: logo(p), name: p.name, link: p.link, text: p.text[lang], meta: tx(p.when) });
      if (p.stack && p.stack.length) entry.querySelector('.stack-entry__body').appendChild(el('span', 'stack-entry__desc stack-entry__tech', p.stack.join(', ')));
      return entry;
    }))));
    panels.appendChild(panel('build', sheetList(C.areas.map(function (a) {
      return richEntry({ name: a.name[lang], text: a.text[lang] });
    }))));
    panels.appendChild(panel('path', sheetList(C.journey.map(function (j) {
      return richEntry({ name: j.name[lang], text: j.text[lang], meta: j.when[lang] });
    }))));
    panels.appendChild(panel('security', sheetList(C.security.map(function (p) {
      return richEntry({ name: tx(p.name), text: p.text[lang], meta: p.tag ? p.tag[lang] : tx(p.when) });
    }))));
    panels.appendChild(panel('tools', sheetList(C.tools.map(function (g) {
      var li = el('li', 'stack-entry stack-entry--rich'), body = el('span', 'stack-entry__body');
      body.appendChild(el('span', 'stack-entry__title', g[lang]));
      body.appendChild(el('span', 'stack-entry__desc', g.items[lang].join(', ')));
      li.appendChild(body);
      return li;
    }))));
    panels.appendChild(panel('school', sheetList(C.school.map(function (p) {
      return richEntry({ name: tx(p.name), text: p.text[lang], meta: tx(p.when) });
    }))));
    root.appendChild(panels);
  }

  function renderLinks() {
    $('#l-mail').href = 'mailto:' + C.links.mail;
    $('#cta-mail').href = 'mailto:' + C.links.mail;
    $('#cta-gh').href = C.links.github;
    $('#dock-mail').href = 'mailto:' + C.links.mail;
    $('#dock-gh').href = C.links.github;
    $('#dock-li').href = C.links.linkedin;
    $('#l-gh').href = C.links.github;
    $('#l-li').href = C.links.linkedin;
  }

  /* ---------------- seletor temporário de fundo (?fundos na URL) ---------------- */
  if (new URLSearchParams(location.search).has('fundos')) {
    var pick = el('div', 'bg-pick'), names = ['grafite', 'azul', 'pontos', 'grão quente', 'brilho'];
    pick.appendChild(el('span', '', 'fundo:'));
    names.forEach(function (n, i) {
      var b = el('button', '', (i + 1) + ' ' + n);
      b.type = 'button';
      b.onclick = function () {
        document.documentElement.dataset.bg = String(i + 1);
        try { localStorage.setItem('bg-dark', String(i + 1)); } catch (e) { /* ignora */ }
        $$('button', pick).forEach(function (x, j) { x.classList.toggle('on', j === i); });
      };
      if (document.documentElement.dataset.bg === String(i + 1)) b.classList.add('on');
      pick.appendChild(b);
    });
    document.body.appendChild(pick);
  }

  /* ---------------- partida ---------------- */
  applyLang();
  playIntro();
})();
