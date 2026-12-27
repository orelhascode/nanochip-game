// ARTE — personagens, cenário e peças partilhadas do interior do chip. Estilo: memoria/ESTETICA.md
window.Arte = (() => {
  const { P, R, caixa, linha, elipse, tela, boneco, texto, partir, roda, acaso, largura } = Pixel;

  // ---------- Personagens. Os pés ficam em (p.x, p.y). ----------
  const CORES = { ...P, k: P.k, o: P.c1, O: P.c2, l: P.c3, L: P.c4, i: P.e1, I: P.e2, q: '#e9e4d8', Q: '#a9a6b8', m: '#5a3218', M: '#7d4a26', R: '#7a3148', Z: '#4d1d33', T: '#a87848', H: '#cf9f68', U: '#7d5532', u: '#b98455' };
  const PERNAS = {
    frente: [['..kbbbbbBk..', '..kbbkkbBk..', '..kbbkkbBk..', '..kmmkkmmk..', '...kk..kk...'], ['..kbbbbbBk..', '..kbbkkbBk..', '..kbbkkmmk..', '..kmmk.kk...', '...kk.......'], ['..kbbbbbBk..', '..kbbkkbBk..', '..kmmkkbBk..', '...kk.kmmk..', '.......kk...']],
    lado: [['...kbbbBk...', '...kbbbBk...', '...kbbbBk...', '...kmmmmk...', '....kkkk....'], ['..kbbbbBk...', '..kbbkbBBk..', '.kbbk.kbBk..', '.kmmk.kmmmk.', '..kk...kkk..'], ['...kbbbBk...', '...kbbBBk...', '...kbkBBk...', '...kmmmkk...', '....kkk.....']]
  };
  const STEVE = {
    baixo: ['...kkkkkkk..', '..kYhhYYYyk.', '.kYhYYYYYYyk', '.kYYYYYYYYyk', '.kYYsYYssYyk', '.kYsssssssyk', '.ksskssksdk.', '.ksskssksdk.', '..kssssssdk.', '..kkssmsdk..', '.kwwkssdkgk.', 'kwwwwkkwwwgk', 'kwkwwwgwwkgk', 'ksk.wwgww.sk'.replace(/\./g, 'w'), '.kkmmmLmmkk.'],
    cima: ['...kkkkkkk..', '..kYYYhhYyk.', '.kYYYhYYYYyk', '.kYYYYYYYYyk', '.kYYYYYYYYyk', '.kYYYYyYYYyk', '.kyYYYYYYyyk', '.kyyYyYYyyk.', '..kyyyyyyyk.', '..kkkddkkk..', '.kwwwwwwwgk.', 'kwwwwwwwwwgk', 'kwkwwwwwwkgk', 'kskwwwwwwksk', '.kkmmmmmmkk.'],
    lado: ['...kkkkkkk..', '..kyYYhhYYk.', '.kyYYYhYYYYk', '.kyYYYYYYYYk', '.kyyYYYYsYsk', '.kyyYYssssk.', '.kyydsssksk.', '..kydsssksk.', '..kddsssssdk', '...kddssmk..', '...kwwksk...', '..kgwwwwwk..', '..kgwkwwwk..', '..kgwksswk..', '...kmmmmk...']
  };
  // Tristan: mais alto e mais magro do que o Stivardo, castanho-claro, barba curta, óculos de latão ao pescoço e casaco comprido.
  const AMIGO = {
    frente: ['...kkkkkk..', '..kTHHTTTk.', '.kTHTTTTTUk', '.kTTTTTTTUk', '.kTTsTTssUk', '.kUssssssUk', '.ksskssksdk', '.ksskssksdk', '.kussssssuk', '.kuusddsuuk', '.kuuummuuuk', '..kkuuuukk.', '..klIllIlk.', '.kRRkqqkRZk', '.kRRRqqRRZk', '.kRkRRRRkZk', '.kRkRlRRkZk', '.kskRRRRksk', '..kRRRRRZk.', '..kRRkkRZk.', '..kRRkkRZk.', '..kRZkkRZk.', '..kmmkkmmk.', '...kk..kk..']
  };
  const feitos = {};
  function imagem(nome) {
    if (feitos[nome]) return feitos[nome];
    const [quem, dir, f] = nome.split('-');
    const linhas = quem === 'amigo' ? AMIGO.frente : [...STEVE[dir], ...PERNAS[dir === 'lado' ? 'lado' : 'frente'][+f]];
    return feitos[nome] = boneco(linhas, CORES);
  }
  function sombra(c, x, y, r = 6) { R(c, 'rgba(6,4,16,.55)', x - r, y - 1, r * 2, 2); R(c, 'rgba(6,4,16,.55)', x - r + 2, y - 2, r * 2 - 4, 4); }
  function por(c, img, x, y, vira) {
    x = Math.round(x - img.width / 2); y = Math.round(y - img.height);
    if (!vira) return c.drawImage(img, x, y);
    c.save(); c.translate(x + img.width, y); c.scale(-1, 1); c.drawImage(img, 0, 0); c.restore();
  }
  function steve(c, p, t) {
    const dir = p.dir || 'baixo', f = p.anda ? [0, 1, 0, 2][Math.floor(t * 9) % 4] : 0;
    if (!p.semSombra) sombra(c, p.x, p.y);
    por(c, imagem(`steve-${dir}-${f}`), p.x, p.y + 1 - (p.anda && f ? 1 : 0), dir === 'lado' && p.lado < 0);
  }
  function amigo(c, p, t) { sombra(c, p.x, p.y, 5); por(c, imagem('amigo-frente-0'), p.x, p.y + 1 - (Math.sin(t * 2.4) > .6 ? 1 : 0), p.lado < 0); }

  // ---------- Cenário ----------
  const TEMAS = {
    1: { longe: [P.n0, P.n1, P.n2], pista: P.t1, luz: P.e1, chao: ['#2b2a55', '#37356a', '#232148'], latao: [P.c0, P.c1, P.c2, P.c3] },
    2: { longe: ['#07121a', '#0c2230', '#123744'], pista: '#1d6a55', luz: '#8dffb0', chao: ['#1f3f4c', '#29525d', '#17303c'], latao: [P.c0, P.c1, P.c2, P.c3] },
    3: { longe: ['#12060f', '#260c22', '#3d1433'], pista: '#7a2350', luz: P.m2, chao: ['#3d2442', '#4d2f52', '#2e1933'], latao: [P.c0, P.c1, P.c2, P.c3] }
  };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const dentro = (rs, x, y, m = 0) => rs.some(r => x >= r[0] + m && x < r[0] + r[2] - m && y >= r[1] + m && y < r[1] + r[3] - m);

  // O abismo do chip: blocos de silício e pistas ao longe, escuros para não competirem com o jogo.
  function abismo(tema) {
    const T = TEMAS[tema], [f, c] = tela(320, 180), ale = acaso(tema * 97 + 5);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const v = y / 180 * 1.6 + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - .5) * .5; R(c, T.longe[v < .55 ? 0 : v < 1.25 ? 1 : 1], x, y);
    }
    for (let i = 0; i < 34; i++) {
      const l = 12 + ale() * 34 | 0, a = 10 + ale() * 30 | 0, x = ale() * 320 | 0, y = ale() * 180 | 0;
      R(c, P.k, x, y, l, a + 3); R(c, T.longe[1], x, y, l, a); R(c, T.longe[2], x, y, l, 1); R(c, T.longe[2], x, y, 1, a);
      for (let k = 0; k < 3; k++) if (ale() < .5) R(c, T.pista, x + 3 + (ale() * (l - 6) | 0), y + 3 + (ale() * (a - 6) | 0), 2, 1);
    }
    const pistas = [];
    for (let i = 0; i < 16; i++) {
      let x = ale() * 40 | 0, y = 4 + (ale() * 21 | 0) * 8; const pts = [[x, y]];
      while (x < 320) { const nx = x + 20 + (ale() * 60 | 0), ny = Math.max(4, Math.min(176, y + ((ale() * 5 | 0) - 2) * 8)); pts.push([nx, y], [nx, ny]); linha(c, T.pista, x, y, nx, y); linha(c, T.pista, nx, y, nx, ny); R(c, T.pista, nx - 1, ny - 1, 3, 3); x = nx; y = ny; }
      pistas.push(pts);
    }
    return { f, c, pistas, tema };
  }
  // Plataformas: retângulos [x, y, largura, altura], unidos, com borda de latão e espessura.
  function chao(rects, tema = 1) {
    const T = TEMAS[tema], m = abismo(tema), c = m.c, H = 9;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      if (dentro(rects, x, y)) {
        const perto = !dentro(rects, x - 1, y) || !dentro(rects, x + 1, y) || !dentro(rects, x, y - 1) || !dentro(rects, x, y + 1);
        const perto2 = !dentro(rects, x - 2, y) || !dentro(rects, x + 2, y) || !dentro(rects, x, y - 2) || !dentro(rects, x, y + 2);
        const perto3 = !dentro(rects, x - 3, y) || !dentro(rects, x + 3, y) || !dentro(rects, x, y - 3) || !dentro(rects, x, y + 3);
        const u = x % 16, w = y % 12, par = ((x >> 4) + (y / 12 | 0)) & 1;
        R(c, perto ? T.latao[3] : perto2 ? T.latao[2] : perto3 ? P.k : u === 0 || w === 0 ? T.chao[2] : (u === 1 || w === 1) && par ? T.chao[1] : (u === 3 && w === 3) ? T.chao[1] : T.chao[0], x, y);
      } else for (let k = 1; k <= H; k++) if (dentro(rects, x, y - k)) {
        R(c, k === 1 || k === H ? P.k : x % 16 === 8 && k === 4 ? T.latao[3] : k < 4 ? T.latao[1] : T.latao[0], x, y); break;
      }
    }
    return m;
  }
  // Vida por cima do fundo: impulsos nas pistas e pó luminoso. `rects` tapa os impulsos debaixo das plataformas.
  function vida(c, m, t, rects = []) {
    const T = TEMAS[m.tema];
    m.pistas.forEach((pts, i) => {
      if (i % 2) return;
      let falta = (t * 45 + i * 71) % 460;
      for (let k = 1; k < pts.length; k++) {
        const [a, b] = pts[k - 1], [x, y] = pts[k], d = Math.abs(x - a) + Math.abs(y - b);
        if (falta <= d) { const q = d ? falta / d : 0, px = Math.round(a + (x - a) * q), py = Math.round(b + (y - b) * q); if (!dentro(rects, px, py, -1) && !dentro(rects, px, py - 6, -4)) { R(c, T.luz, px - 1, py, 3, 1); R(c, T.luz, px, py - 1, 1, 3); } break; }
        falta -= d;
      }
    });
    for (let i = 0; i < 22; i++) {
      const y = 180 - (t * (4 + i % 5 * 2) + i * 37) % 190, x = (i * 53 % 320) + Math.sin(t * .7 + i) * 5;
      if (Math.sin(t * 3 + i * 2) > -.3) R(c, i % 4 ? T.pista : T.luz, x, y);
    }
  }
  function vapor(c, x, y, t, fase = 0) {
    for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4 + fase) % 1, r = 1 + q * 4; if (q < .85) elipse(c, q < .4 ? 'rgba(207,211,230,.5)' : 'rgba(207,211,230,.22)', x + Math.sin(q * 5 + i) * 3, y - q * 22, r); }
  }
  function cano(c, x, y, l, a) {
    const deitado = l > a; R(c, P.k, x - 1, y - 1, l + 2, a + 2); R(c, P.c1, x, y, l, a);
    if (deitado) { R(c, P.c3, x, y + 1, l, 1); R(c, P.c0, x, y + a - 1, l, 1); } else { R(c, P.c3, x + 1, y, 1, a); R(c, P.c0, x + l - 1, y, 1, a); }
    for (let k = 10; k < (deitado ? l : a); k += 26) deitado ? (R(c, P.k, x + k - 1, y - 2, 5, a + 4), R(c, P.c2, x + k, y - 1, 3, a + 2)) : (R(c, P.k, x - 2, y + k - 1, l + 4, 5), R(c, P.c2, x - 1, y + k, l + 2, 3));
  }
  // Canhão de eletrões: bobina de latão com bolbo.
  function canhao(c, x, y, t) {
    sombra(c, x, y + 1, 11); caixa(c, x - 10, y - 8, 20, 9, P.c1); R(c, P.c3, x - 9, y - 7, 18, 1); R(c, P.c4, x - 7, y - 4); R(c, P.c4, x + 6, y - 4);
    for (let i = 0; i < 3; i++) { caixa(c, x - 6 + i, y - 12 - i * 3, 12 - i * 2, 4, P.c2); }
    elipse(c, P.k, x, y - 23, 5); elipse(c, Math.sin(t * 9) > 0 ? P.e1 : P.e0, x, y - 23, 4); R(c, P.e2, x - 2, y - 25, 2, 2);
    caixa(c, x + 5, y - 17, 10, 6, P.c3); R(c, P.e1, x + 13, y - 15, 2, 2);
  }
  // As três luzes do chip, sempre no topo. Ver memoria/HISTORIA.md antes de lhes mexer.
  function emblema(c, x, y, grande = false) {
    const e = grande ? 3 : 1, d = grande ? 26 : 9;
    if (!grande) { caixa(c, x - 15, y - 5, 30, 10, P.k, P.c3); }
    [[P.r1, '#ffd0c4'], [grande ? P.n2 : P.n3, P.n4], [P.e1, P.br]].forEach(([k, b], i) => { const X = x + (i - 1) * d; if (grande) elipse(c, P.c2, X, y, 10); elipse(c, P.k, X, y, 3 * e - (grande ? 1 : 0)); elipse(c, k, X, y, 2 * e + (grande ? 1 : 0)); R(c, b, X - e, y - e, e, e); });
  }
  function barra(c, nome) {
    R(c, P.k, 0, 0, 320, 15); R(c, P.c1, 0, 14, 320, 1); R(c, P.c3, 0, 15, 320, 1); R(c, P.k, 0, 16, 320, 1);
    texto(c, nome, 5, 4, P.c4); emblema(c, 160, 7); texto(c, 'H hint  Esc exit', 315, 4, P.n5, 'dir');
  }
  function placa(c, t, x, y, cor = P.p) { const l = largura(t) + 9; caixa(c, Math.round(x - l / 2), y - 6, l, 13, P.k, P.c2); texto(c, t, x, y - 3, cor, 'centro'); }
  function dialogo(c, f, letras, emCima, escolha = 0) {
    const eSteve = f.quem === 'Stivardo'; c.save(); if (emCima) c.translate(0, -103);
    R(c, P.k, 6, 122, 308, 54); R(c, P.c3, 7, 123, 306, 52); R(c, P.c1, 8, 124, 304, 50); R(c, P.n1, 9, 125, 302, 48);
    for (const [x, y] of [[8, 124], [309, 124], [8, 171], [309, 171]]) R(c, P.c4, x, y, 3, 3);
    caixa(c, 14, 130, 32, 38, P.n2, P.c2);
    c.save(); c.beginPath(); c.rect(15, 131, 30, 36); c.clip();
    const img = imagem(eSteve ? 'steve-baixo-0' : 'amigo-frente-0'); c.drawImage(img, 0, 0, img.width, 16, 30 - img.width, eSteve ? 136 : 134, img.width * 2, 32); c.restore();
    texto(c, f.quem, 52, 130, eSteve ? P.Y : P.c3);
    let resta = letras; partir(f.texto, 250).forEach((l, i) => { texto(c, l.slice(0, Math.max(0, resta)), 52, 142 + i * 10, P.p); resta -= l.length + 1; });
    if (f.etiqueta) texto(c, f.etiqueta, 306, 130, P.a1, 'dir');
    if (letras >= f.texto.length) {
      if (f.opcoes) { let x = 52; f.caixas = []; f.opcoes.forEach((o, i) => { const l = largura(o.texto) + 11, s = i === escolha; f.caixas.push([x, emCima ? 58 : 161, l, 12]); caixa(c, x, 161, l, 12, s ? P.c2 : P.n2, s ? P.a1 : P.n4); texto(c, o.texto, x + 6, 163, s ? P.br : P.n5); x += l + 6; }); texto(c, Motor.toque ? 'Tap one' : '◂ ▸ Enter', 306, 163, P.a1, 'dir'); }
      else texto(c, Motor.toque ? 'Tap ▸' : 'Enter ▸', 306, 163, P.a1, 'dir');
    }
    c.restore();
  }
  return { P, TEMAS, steve, amigo, sombra, imagem, por, abismo, chao, vida, vapor, cano, canhao, emblema, barra, placa, dialogo, dentro, roda };
})();
