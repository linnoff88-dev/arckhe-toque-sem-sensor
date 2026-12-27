/* simulador.js — desenho, controles e animação. A conta está em tato.js. */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search), $ = function (i) { return document.getElementById(i); };
  var lang = TEXTOS[q.get('lang')] ? q.get('lang') : 'pt', T = TEXTOS[lang];
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var e = { objeto: Tato.OBJETOS[q.get('objeto')] ? q.get('objeto') : 'pena', mao: Tato.MAOS[q.get('mao')] ? q.get('mao') : 'leve',
    limite: Math.min(60, Math.max(1, Math.round(+q.get('limite')) || 3)), semente: +q.get('semente') || 1, r: null, n: 0, ini: 0, indo: false };

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang; document.title = T.titulo;
  document.querySelectorAll('[data-t]').forEach(function (x) { x.textContent = T[x.getAttribute('data-t')]; });
  document.querySelectorAll('[data-l]').forEach(function (x) { if (x.getAttribute('data-l') === lang) x.setAttribute('aria-current', 'true'); });
  $('guia').textContent = T.guia; $('guia').href = T.guiaUrl;
  if (q.get('limpo')) document.body.classList.add('limpo');
  var cv = $('c'), c = cv.getContext('2d'), W, H; cv.setAttribute('aria-label', T.aria);

  function diz(a, b) { $('frase').textContent = a; var s = document.createElement('small'); s.textContent = b; $('frase').appendChild(s); }
  function troca(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function mostra() {
    document.querySelectorAll('[data-o]').forEach(function (b) { var k = b.getAttribute('data-o'); b.textContent = T[k]; b.setAttribute('aria-pressed', k === e.objeto); b.disabled = e.indo; });
    document.querySelectorAll('[data-m]').forEach(function (b) { var k = b.getAttribute('data-m'); b.textContent = T[k]; b.setAttribute('aria-pressed', k === e.mao); b.disabled = e.indo; });
    $('dMao').textContent = T['d' + e.mao]; $('lim').value = e.limite; $('oLim').textContent = e.limite + ' mA';
    $('lim').setAttribute('aria-valuetext', e.limite + ' mA');
    ['lim', 'bAr', 'bVai', 'bMil'].forEach(function (i) { $(i).disabled = e.indo; }); $('bVai').textContent = e.indo ? T.bPara : T.bVai;
  }
  function limpa() { e.r = null; e.n = 0; $('placar').textContent = ''; diz(T.espera, T.esperaD); mostra(); desenha(); }

  function fechar() {
    if (e.indo) return;
    e.r = Tato.fechar({ mao: e.mao, objeto: e.objeto, limite: e.limite, semente: e.semente++ }); e.n = 0; e.indo = true; e.ini = 0;
    diz(T.andando, T.andandoD); mostra();
    if (cv.getBoundingClientRect().top < 0) cv.scrollIntoView({ block: 'start', behavior: reduz ? 'auto' : 'smooth' });
    if (reduz || q.get('t') === 'fim') { e.n = e.r.pontos.length; fim(); } else requestAnimationFrame(anda);
  }
  function anda(t) {
    if (!e.ini) e.ini = t;
    e.n = Math.min(e.r.pontos.length, 1 + Math.floor((t - e.ini) * 0.11)); desenha();
    if (e.n < e.r.pontos.length) requestAnimationFrame(anda); else fim();
  }
  function fim() {
    e.indo = false; var r = e.r, f = r.forca < 10 ? r.forca.toFixed(1) : Math.round(r.forca).toString();
    if (lang !== 'en') f = f.replace('.', ',');
    if (r.fim === 'estragou') diz(T.estragou[e.objeto], T.estragouD); else diz(T[r.fim], troca(T[r.fim + 'D'], { f: f }));
    mostra(); desenha();
  }

  /* ---------- desenho ---------- */
  function tam() { var d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); desenha(); }
  function osso(a, b, g) { c.lineCap = 'round'; c.strokeStyle = '#05070c'; c.lineWidth = g + 4; linha(a, b); c.strokeStyle = '#aab2c2'; c.lineWidth = g; linha(a, b); c.strokeStyle = '#d9dee8'; c.lineWidth = g * 0.25; linha({ x: a.x, y: a.y - g * 0.22 }, { x: b.x, y: b.y - g * 0.22 }); }
  function linha(a, b) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
  function bola(p, r, cor) { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fillStyle = cor; c.fill(); }

  function desenha() {
    if (!W) return;
    var est = W < 520, hc = H * (est ? 0.52 : 0.56), p = e.r && e.n ? e.r.pontos[e.n - 1] : { x: 0, forca: 0, mA: Tato.MAOS[e.mao].base };
    c.clearRect(0, 0, W, H); cena(hc, p, est); grafico(hc, est);
  }
  function cena(h, p, est) {
    var mesa = h - 14, mm = (h - 54) / 108, y = function (v) { return mesa - (100 - v) * mm; }, ox = W * 0.68, u = Math.min(h / 300, W / 620);
    var acabou = e.r && e.n >= e.r.pontos.length, est1 = acabou && e.r.fim === 'estragou', o = Tato.OBJETOS[e.objeto];
    var topo = Math.max(o.onde, p.x > o.onde ? p.x : 0);
    c.fillStyle = '#141b2b'; c.fillRect(0, mesa, W, h - mesa);
    if (e.objeto === 'pena') pena(ox, y(topo), mesa, mm, est1); else if (e.objeto === 'copo') copo(ox, y(topo), mesa, mm, est1); else porca(ox, y(o.onde), mesa, mm);
    /* antebraço, motor e dedo */
    var n = { x: W * 0.36, y: h * 0.40 }, gr = 26 * u, dica = { x: ox, y: y(p.x) - gr / 2 }, L = Math.max(W * 0.2, Math.hypot(ox - n.x, y(100) - n.y) / 1.9);
    var dx = dica.x - n.x, dy = dica.y - n.y, r = Math.min(Math.hypot(dx, dy), 2 * L - 1), a = Math.atan2(dy, dx) - Math.acos(r / (2 * L));
    var j = { x: n.x + L * Math.cos(a), y: Math.max(gr, n.y + L * Math.sin(a)) };
    c.fillStyle = '#1b2233'; c.strokeStyle = '#3b465f'; c.lineWidth = 2; c.beginPath(); c.roundRect(-20, n.y - 44 * u, n.x + 20, 88 * u, 14 * u); c.fill(); c.stroke();
    var carga = Math.max(0, Math.min(1, (p.mA - Tato.MAOS[e.mao].base) / 60)), m = { x: W * 0.13, y: n.y }, rm = 30 * u;
    c.save(); c.shadowColor = '#697B93'; c.shadowBlur = 6 + 40 * carga; bola(m, rm, '#25304a'); c.restore();
    c.strokeStyle = 'rgb(' + Math.round(70 + 180 * carga) + ',' + Math.round(150 + 54 * carga) + ',' + Math.round(230 - 210 * carga) + ')'; c.lineWidth = 5 * u; c.beginPath(); c.arc(m.x, m.y, rm, 0, 7); c.stroke();
    var g = p.x / 12; linha(m, { x: m.x + rm * 0.8 * Math.cos(g), y: m.y + rm * 0.8 * Math.sin(g) });
    if (e.mao === 'dura') [0, 1, 2].forEach(function (k) { engrena(m.x + (52 + 30 * k) * u, m.y + (k % 2 ? 10 : -10) * u, 17 * u, k % 2 ? g : -g); });
    osso(n, j, gr); osso(j, dica, gr * 0.86); bola(n, gr * 0.62, '#4b566e'); bola(j, gr * 0.55, '#4b566e'); bola(dica, gr * 0.5, '#2b3347');
    c.strokeStyle = '#6C67BD'; c.lineWidth = Math.max(2, 3 * u); c.beginPath(); c.moveTo(e.mao === 'dura' ? m.x + 130 * u : m.x + rm, m.y - 6 * u); c.lineTo(n.x, n.y - gr * 0.3); c.lineTo(j.x, j.y - gr * 0.15); c.lineTo(dica.x - gr * 0.3, dica.y - gr * 0.4); c.stroke();
    var fs = est ? 13 : 15; c.font = '600 ' + fs + 'px Inter'; c.textAlign = 'center'; c.fillStyle = '#c4cad8'; c.fillText(T.motor, m.x, n.y + 44 * u + fs + 5); c.fillStyle = '#6C67BD'; c.fillText(T.tendao, W * 0.29, n.y + 44 * u + fs + 5);
  }
  function engrena(x, y, r, g) { c.save(); c.translate(x, y); c.rotate(g); c.fillStyle = '#7c879d'; for (var k = 0; k < 8; k++) { c.rotate(Math.PI / 4); c.fillRect(-r * 0.18, -r * 1.2, r * 0.36, r * 0.5); } bola({ x: 0, y: 0 }, r * 0.9, '#7c879d'); bola({ x: 0, y: 0 }, r * 0.3, '#1b2233'); c.restore(); }
  function pena(x, t, mesa, mm, ruim) {
    var w = 46 * mm + 40, b = { x: x + w, y: mesa };
    c.fillStyle = '#3b465f'; c.fillRect(b.x - 7, mesa - 14, 14, 14);
    var P = [], k, s; for (k = 0; k <= 26; k++) { s = k / 26; P.push(ruim && s > 0.5 ? { x: b.x - w - (s - 0.5) * w * 0.5, y: t + (s - 0.5) * (mesa - t) * 1.6 } : { x: b.x - w * 2 * s * 0.86, y: mesa - (mesa - t - 3) * Math.sin(Math.min(1, s * 1.72) * Math.PI / 2) + Math.max(0, s - 0.6) * 14 }); }
    c.lineCap = 'round'; c.lineWidth = 3; P.forEach(function (a, i) { if (i < 5 || i > 25) return; var f = Math.sin((i - 4) / 22 * Math.PI) * 15 * Math.max(0.8, mm); c.strokeStyle = i % 2 ? '#f4f6fb' : '#cfd6e6'; linha(a, { x: a.x - 9, y: a.y + f }); linha(a, { x: a.x - 9, y: a.y + 1 }); });
    c.strokeStyle = ruim ? '#ff6b5e' : '#ffffff'; c.lineWidth = 3; c.beginPath(); P.forEach(function (a, i) { if (i) c.lineTo(a.x, a.y); else c.moveTo(a.x, a.y); }); c.stroke();
  }
  function copo(x, t, mesa, mm, ruim) {
    var a = 30 * mm, b = 21 * mm, d = ruim ? 9 * mm : 0, m = (t + mesa) / 2; c.beginPath(); c.moveTo(x - a, t); c.lineTo(x - a * 0.86 + d, m); c.lineTo(x - b, mesa); c.lineTo(x + b, mesa); c.lineTo(x + a * 0.86 - d, m); c.lineTo(x + a, t); c.closePath();
    c.fillStyle = 'rgba(125,211,252,.18)'; c.fill(); c.strokeStyle = ruim ? '#ff6b5e' : '#bfe6fb'; c.lineWidth = 3; c.stroke();
  }
  function porca(x, t, mesa, mm) {
    var h = mesa - t, w = 34 * mm; c.fillStyle = '#8f99ad'; c.fillRect(x - w, t, 2 * w, h); c.fillStyle = '#b9c1d0'; c.fillRect(x - w * 0.5, t, w, h); c.strokeStyle = '#e6eaf2'; c.lineWidth = 2; c.strokeRect(x - w, t, 2 * w, h); linha({ x: x - w * 0.5, y: t }, { x: x - w * 0.5, y: mesa }); linha({ x: x + w * 0.5, y: t }, { x: x + w * 0.5, y: mesa });
  }
  function grafico(y0, est) {
    var b = Tato.MAOS[e.mao].base, min = b - 40, max = b + 80, fs = est ? 13 : 15, l = est ? 14 : 20, r = W - l, t = y0 + fs + 18, f = H - fs - 14;
    var X = function (v) { return l + (r - l) * v / 100; }, Y = function (v) { return f - (f - t) * (Math.max(min, Math.min(max, v)) - min) / (max - min); };
    c.fillStyle = '#0c0c10'; c.fillRect(0, y0, W, H - y0); c.font = '600 ' + fs + 'px Inter'; c.textAlign = 'left'; c.fillStyle = '#697B93'; c.fillText(T.gCor, l, y0 + fs + 6);
    c.textAlign = 'right'; c.fillStyle = '#a5a5b1'; c.fillText(T.gCam, r, H - 6);
    c.lineWidth = 1; c.strokeStyle = '#4a4a58'; linha({ x: l, y: Y(b) }, { x: r, y: Y(b) }); c.textAlign = 'left'; c.fillText(T.gBase + ': ' + b, l, Y(b - Tato.MAOS[e.mao].tremor) + fs + 4);
    c.setLineDash([8, 6]); c.lineWidth = 2; c.strokeStyle = '#6C67BD'; linha({ x: l, y: Y(b + e.limite) }, { x: r, y: Y(b + e.limite) }); c.setLineDash([]);
    c.textAlign = 'right'; c.fillStyle = '#6C67BD'; c.fillText(T.gLim + ': ' + b + ' + ' + e.limite + ' = ' + (b + e.limite), r, Y(b + e.limite) - 6);
    if (!e.r || !e.n) return;
    c.strokeStyle = '#697B93'; c.lineWidth = 2; c.beginPath(); for (var i = 0; i < e.n; i++) { var p = e.r.pontos[i]; if (i) c.lineTo(X(p.x), Y(p.mA)); else c.moveTo(X(p.x), Y(p.mA)); } c.stroke();
    var u = e.r.pontos[e.n - 1]; bola({ x: X(u.x), y: Y(u.mA) }, 5, '#fff');
  }

  /* ---------- controles ---------- */
  document.querySelectorAll('[data-o]').forEach(function (b) { b.onclick = function () { e.objeto = b.getAttribute('data-o'); limpa(); }; });
  document.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { e.mao = b.getAttribute('data-m'); limpa(); }; });
  $('lim').oninput = function () { e.limite = +this.value; limpa(); };
  $('bVai').onclick = fechar;
  $('bAr').onclick = function () { e.limite = Tato.ensaiar(e.mao, e.semente); limpa(); diz(troca(T.ensaio, { l: e.limite }), T.ensaioD); };
  $('bMil').onclick = function () {
    var r = Tato.placar(e.mao, e.objeto, e.limite, 1000), d = $('placar'); d.textContent = '';
    [['sentiu', 'pSentiu', '#5eead4'], ['noAr', 'pNoAr', '#a5a5b1'], ['estragou', 'pEstragou', '#ff6b5e'], ['naoSentiu', 'pNaoSentiu', '#697B93']].forEach(function (k) {
      if (k[0] === 'naoSentiu' && !r.naoSentiu) return;
      var x = document.createElement('div'); x.className = 'barra'; x.innerHTML = '<span></span><span><i></i></span><b></b>';
      x.children[0].textContent = T[k[1]]; x.querySelector('i').style.cssText = 'width:' + r[k[0]] / 10 + '%;background:' + k[2]; x.children[2].textContent = r[k[0]].toLocaleString(lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es-AR' : 'en'); d.appendChild(x); });
  };
  addEventListener('resize', tam); limpa(); tam(); if (document.fonts) document.fonts.ready.then(desenha);
  if (q.get('demo')) setTimeout(fechar, reduz ? 0 : 400);
})();
