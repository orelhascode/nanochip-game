// PIXEL — desenho em pixels verdadeiros: nada aqui usa arcos, curvas ou texto do browser, que ficariam esbatidos.
// Todas as coordenadas são pixels do ecrã de 320×180.
window.Pixel = (() => {
  // Paleta fechada. Usar só estas cores (ver memoria/ESTETICA.md).
  const P = {
    k: '#120c1e', n0: '#0a0916', n1: '#141230', n2: '#1f1c47', n3: '#322e66', n4: '#514c8c', n5: '#8a86bd',
    t0: '#0c2a33', t1: '#15505a', t2: '#2a8a8c',
    c0: '#3b1b14', c1: '#6e3420', c2: '#a8572a', c3: '#dd913f', c4: '#ffd27a',
    e0: '#1b7fb0', e1: '#3fe0ff', e2: '#c9fbff', m0: '#5c1a55', m1: '#c23a8c', m2: '#ff8ac4',
    v0: '#1f6b45', v1: '#58d68b', r0: '#8c1f2d', r1: '#ff4f4f', a1: '#ffcf4a',
    Y: '#f8d15a', y: '#c58a24', h: '#fff0a6', s: '#f4bd8e', d: '#c87f56', w: '#fbf6ea', g: '#b7bbd6',
    b: '#dcc093', B: '#a98a5c', p: '#f6e6bf', cz: '#6d7391', br: '#ffffff'
  };
  const R = (c, cor, x, y, l = 1, a = 1) => { c.fillStyle = cor; c.fillRect(Math.round(x), Math.round(y), Math.round(l), Math.round(a)); };
  function caixa(c, x, y, l, a, dentro, borda = P.k) { R(c, borda, x + 1, y, l - 2, a); R(c, borda, x, y + 1, l, a - 2); R(c, dentro, x + 1, y + 1, l - 2, a - 2); }
  function linha(c, cor, x0, y0, x1, y1, esp = 1) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, o = esp >> 1;
    let er = dx + dy; c.fillStyle = cor;
    for (;;) { c.fillRect(x0 - o, y0 - o, esp, esp); if (x0 === x1 && y0 === y1) break; const e2 = 2 * er; if (e2 >= dy) { er += dy; x0 += sx; } if (e2 <= dx) { er += dx; y0 += sy; } }
  }
  function elipse(c, cor, cx, cy, rx, ry = rx) {
    c.fillStyle = cor;
    for (let y = Math.ceil(-ry); y <= ry; y++) { const m = Math.round(rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry)))); if (m > 0) c.fillRect(Math.round(cx) - m, Math.round(cy) + y, m * 2, 1); }
  }
  function poli(c, cor, pts) {
    const ys = pts.map(p => p[1]); c.fillStyle = cor;
    for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
      const xs = [], m = y + .5;
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if ((p[1] <= m) !== (q[1] <= m)) xs.push(p[0] + (m - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) { const a = Math.round(xs[i]); c.fillRect(a, y, Math.max(1, Math.round(xs[i + 1]) - a), 1); }
    }
  }
  function trama(c, cor, x, y, l, a, fase = 0) { c.fillStyle = cor; for (let j = 0; j < a; j++) for (let i = (j + fase) & 1; i < l; i += 2) c.fillRect(x + i, y + j, 1, 1); }
  function tela(l, a) { const f = document.createElement('canvas'); f.width = l; f.height = a; const c = f.getContext('2d'); c.imageSmoothingEnabled = false; return [f, c]; }

  // Boneco a partir de linhas de texto: cada letra é uma cor de `cores`, o ponto é transparente.
  function boneco(linhas, cores) {
    const l = Math.max(...linhas.map(s => s.length)), [f, c] = tela(l, linhas.length);
    linhas.forEach((s, y) => [...s].forEach((ch, x) => { if (ch !== '.') { if (!cores[ch]) throw Error(`cor "${ch}" desconhecida`); R(c, cores[ch], x, y); } }));
    return f;
  }
  // Desenha `fazer(c)` com um contorno escuro de 1 pixel à volta.
  function comContorno(c, x, y, l, a, fazer, cor = P.k) {
    const [f, d] = tela(l, a); fazer(d);
    const [m, e] = tela(l, a); e.drawImage(f, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = cor; e.fillRect(0, 0, l, a);
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.drawImage(m, x + i, y + j);
    c.drawImage(f, x, y); return f;
  }
  function silhueta(f, cor) { const [m, e] = tela(f.width, f.height); e.drawImage(f, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = cor; e.fillRect(0, 0, f.width, f.height); return m; }

  // Letra 5×7: cinco colunas por carácter, bit 0 em cima.
  const G = {}; const TAB = '0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44 0008364100 0000770000 0041360800 0201020402'.split(' ');
  const le = s => s.match(/../g).map(q => parseInt(q, 16));
  TAB.forEach((s, i) => G[String.fromCharCode(32 + i)] = le(s));
  Object.entries({ '→': '08082A1C08', '≥': '51514A4A44', '≤': '444A4A5151', '·': '0000080000', 'µ': 'FC4040207C', '▸': '003E1C0800', '◂': '00081C3E00', '×': '2214081422', 'º': '0006090600', '°': '0006090600', '²': '00090D0A00', '−': '0808080808', 'π': '047C047C04', 'Λ': '601C031C60', 'Δ': '6058465860', 'φ': '1C227F221C', 'θ': '3C4A4A4A3C', 'λ': '6214081060', 'ı': '00447C4000' }).forEach(([k, s]) => G[k] = le(s));
  const ACENTO = { '\u0301': [[3, 0], [2, 1]], '\u0300': [[1, 0], [2, 1]], '\u0302': [[2, 0], [1, 1], [3, 1]], '\u0303': [[1, 1], [2, 0], [3, 1], [4, 0]], '\u0327': [[2, 7], [1, 8]], '\u0308': [[1, 0], [3, 0]] };
  const simples = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const largura = (t, e = 1) => simples(t).length * 6 * e - e;

  // onde: 'esq', 'centro' ou 'dir'. `sombra` desenha uma cópia 1 pixel abaixo e à direita.
  function texto(c, t, x, y, cor = P.p, onde = 'esq', esc = 1, sombra = null) {
    if (sombra) texto(c, t, x + esc, y + esc, sombra, onde, esc);
    x = Math.round(x - (onde === 'centro' ? largura(t, esc) / 2 : onde === 'dir' ? largura(t, esc) : 0)); y = Math.round(y);
    c.fillStyle = cor; const d = t.normalize('NFD'); let maius = false;
    for (let i = 0; i < d.length; i++) {
      const ch = d[i];
      if (ACENTO[ch]) { const sobe = maius && ch !== '\u0327' ? -3 : 0; ACENTO[ch].forEach(([a, b]) => c.fillRect(x - 6 * esc + a * esc, y + (b + sobe) * esc, esc, esc)); continue; }
      const g = G[ch === 'i' && ACENTO[d[i + 1]] ? 'ı' : ch] || G['?'];
      for (let k = 0; k < 5; k++) for (let b = 0; b < 8; b++) if (g[k] >> b & 1) c.fillRect(x + k * esc, y + b * esc, esc, esc);
      maius = ch !== ch.toLowerCase(); x += 6 * esc;
    }
  }
  function partir(t, max) {
    const linhas = []; let l = '';
    for (const p of t.split(' ')) { if (largura(l + p) > max && l) { linhas.push(l.trim()); l = ''; } l += p + ' '; }
    linhas.push(l.trim()); return linhas;
  }

  // Roda dentada em pixels, com 8 fases pré-calculadas (um dente completo).
  const rodas = {};
  function roda(c, cx, cy, r, dentes, t, cores = [P.c0, P.c1, P.c2, P.c3]) {
    const chave = [r, dentes, ...cores].join();
    if (!rodas[chave]) rodas[chave] = [...Array(8)].map((_, f) => {
      const n = r * 2 + 6, [q, d] = tela(n, n), m = n / 2;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const dx = x + .5 - m, dy = y + .5 - m, dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) / (2 * Math.PI) * dentes + f / 8;
        const fora = r - 2 + ((ang % 1 + 1) % 1 < .5 ? 3 : 0); let cor = null;
        if (dist < fora) cor = dist > fora - 1.2 ? cores[0] : dist > r * .66 ? (dx + dy < -r * .5 ? cores[3] : cores[2]) : dist > r * .58 ? cores[0] : null;
        const raio = Math.abs(((ang / dentes * 4) % 1 + 1) % 1 - .5) * dist;           // quatro raios
        if (dist <= r * .6 && raio < r * .09) cor = cores[1];
        if (dist < r * .28) cor = dist < r * .12 ? cores[0] : cores[2];
        if (cor) R(d, cor, x, y);
      }
      return q;
    });
    const f = ((Math.floor(t * 8) % 8) + 8) % 8, q = rodas[chave][f];
    c.drawImage(q, Math.round(cx - q.width / 2), Math.round(cy - q.height / 2));
  }
  function acaso(s) { return () => (s = s * 16807 % 2147483647) / 2147483647; }
  return { P, R, caixa, linha, elipse, poli, trama, tela, boneco, comContorno, silhueta, texto, largura, partir, roda, acaso };
})();
