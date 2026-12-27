// CENÁRIOS — fundos parados da abertura e do lobby. Desenham-se uma vez e guardam-se; quem se mexe é desenhado por cima.
// Escala dentro do chip: 2 pixels = 1 nm. O Stivardo tem 20 pixels, ou seja, 10 nm.
window.Cenarios = (() => {
  const { P, R, caixa, linha, elipse, poli, trama, texto, roda, acaso, tela } = Pixel;
  const PEDRA = ['#2f2a44', '#4a4463', '#6f6685', '#9a8fa3', '#c9bba9'];
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function brilho(c, cor, x, y, r, ry = r) {                                              // luz difusa em pixels, sem anéis
    c.fillStyle = cor; c.globalAlpha = .34; x = Math.round(x); y = Math.round(y);
    for (let j = -Math.round(ry); j <= ry; j++) for (let i = -Math.round(r); i <= r; i++) { const k = 1 - Math.hypot(i / r, j / ry); if (k > 0 && k * 15 > B4[((y + j) & 3) * 4 + ((x + i) & 3)]) c.fillRect(x + i, y + j, 1, 1); }
    c.globalAlpha = 1;
  }

  // Sala de tijolo, base do laboratório
  function fazerOficina() {
    const [f, c] = tela(320, 180), ale = Pixel.acaso(11);
    R(c, '#1d1426', 0, 0, 320, 180);
    for (let y = 0; y < 132; y += 8) for (let x = (y >> 3) % 2 * 10 - 10; x < 320; x += 20) { R(c, ale() < .15 ? '#2c1f36' : '#251a2e', x, y, 19, 7); }
    R(c, '#2f1d1c', 0, 132, 320, 48); for (let i = 0; i < 320; i += 26) R(c, '#241514', i, 132, 1, 48); R(c, '#4a2d26', 0, 132, 320, 1); R(c, '#241514', 0, 150, 320, 1);
    caixa(c, 28, 26, 58, 54, P.n1, P.c1); elipse(c, '#f3e9c0', 66, 44, 8); elipse(c, P.n1, 62, 42, 7); for (let i = 0; i < 9; i++) R(c, P.p, 32 + ale() * 50 | 0, 30 + ale() * 30 | 0);
    for (const [x, a] of [[30, 12], [40, 18], [49, 9], [58, 15], [70, 11], [78, 17]]) R(c, P.n0, x, 79 - a, 8, a);
    R(c, P.c1, 56, 27, 2, 52); R(c, P.c1, 29, 52, 56, 2);
    Arte.cano(c, 0, 12, 320, 5); Arte.cano(c, 110, 17, 5, 60); Arte.cano(c, 296, 17, 6, 115);
    R(c, P.k, 124, 47, 78, 5); R(c, P.c1, 125, 48, 76, 3);                                // prateleira
    [[128, 12, P.t2], [136, 9, P.m1], [144, 14, P.c3], [153, 8, P.v0], [164, 15, P.t1], [176, 10, P.c2], [186, 13, P.m0]].forEach(([x, a, k]) => { caixa(c, x, 47 - a, 8, a, k); R(c, P.br, x + 2, 49 - a, 1, 3); });
    return f;
  }
  // Politécnico de Milão, Piazza Leonardo da Vinci
  function polimi(c) {
    for (let y = 0; y < 150; y++) R(c, y < 40 ? '#0b0a20' : y < 72 ? '#14122f' : y < 98 ? '#211a44' : '#352456', 0, y, 320, 1);
    for (const y of [38, 70, 96]) trama(c, y === 38 ? '#14122f' : y === 70 ? '#211a44' : '#352456', 0, y, 320, 4);
    const a = acaso(23); for (let i = 0; i < 46; i++) R(c, i % 5 ? P.n5 : P.br, a() * 320, 16 + a() * 60);
    brilho(c, P.p, 270, 38, 26); elipse(c, '#f3e9c0', 270, 38, 11); elipse(c, '#0b0a20', 265, 35, 9);
    // Milão ao fundo: agulhas do Duomo e telhados
    const D = '#19143a'; for (const [x, l, h] of [[0, 26, 30], [18, 20, 40], [284, 22, 34], [302, 20, 42]]) R(c, D, x, 146 - h, l, h);
    for (const [x, h] of [[4, 40], [9, 46], [14, 54], [19, 48], [24, 42]]) { R(c, D, x, 146 - h, 3, h); R(c, D, x + 1, 141 - h, 1, 6); }
    // corpo do edifício
    const x0 = 30, x1 = 290, base = 138; R(c, P.k, x0 - 2, 64, x1 - x0 + 4, base - 63);
    R(c, PEDRA[2], x0, 70, x1 - x0, base - 70); for (let y = 108; y < base; y += 5) R(c, PEDRA[1], x0, y, x1 - x0, 1);
    R(c, PEDRA[3], x0 - 4, 66, x1 - x0 + 8, 3); R(c, PEDRA[4], x0 - 4, 65, x1 - x0 + 8, 1); R(c, PEDRA[1], x0 - 2, 69, x1 - x0 + 4, 1);
    R(c, PEDRA[3], x0, 70, x1 - x0, 11); R(c, PEDRA[1], x0, 81, x1 - x0, 1); R(c, PEDRA[1], x0, 106, x1 - x0, 1); R(c, PEDRA[4], x0, 105, x1 - x0, 1);
    for (let x = x0 + 2; x < x1; x += 3) R(c, PEDRA[3], x, 60, 1, 4); R(c, PEDRA[4], x0, 58, x1 - x0, 2); R(c, PEDRA[1], x0, 64, x1 - x0, 1);   // balaustrada
    const V = [44, 73, 102, 131, 160, 189, 218, 247, 276];                              // nove vãos
    for (let i = 0; i <= 9; i++) { const x = 30 + i * 29 - (i === 9 ? 5 : i ? 2 : 0); R(c, PEDRA[3], x, 82, 5, 56); R(c, PEDRA[4], x, 82, 1, 56); R(c, PEDRA[1], x + 4, 82, 1, 56); R(c, PEDRA[4], x - 1, 82, 7, 2); R(c, PEDRA[4], x - 1, 134, 7, 4); if (i !== 1 && i !== 2 && i !== 7 && i !== 8) { R(c, PEDRA[3], x + 1, 55, 3, 4); elipse(c, PEDRA[4], x + 2, 53, 2); } }
    const luz = [0, 0, 0, 1, 0, 0, 1, 0, 0];
    V.forEach((x, i) => {
      const pav = i === 1 || i === 7, porta = i > 2 && i < 6, cor = luz[i] ? P.a1 : '#26406b';
      if (pav) {                                                                        // frontão curvo, brasão, nicho com estátua
        elipse(c, P.k, x, 66, 18, 11); elipse(c, PEDRA[4], x, 66, 17, 10); elipse(c, PEDRA[1], x, 67, 14, 8); R(c, PEDRA[3], x - 18, 66, 36, 3); R(c, PEDRA[4], x - 18, 65, 36, 1); R(c, PEDRA[2], x - 14, 69, 28, 12);
        elipse(c, PEDRA[4], x, 72, 6, 8); elipse(c, PEDRA[2], x, 72, 4, 6); elipse(c, P.c3, x, 71, 2, 3); R(c, P.c4, x - 1, 69, 1, 3);
        R(c, P.k, x - 3, 88, 7, 13); R(c, cor, x - 2, 89, 5, 11); elipse(c, P.k, x, 118, 5, 6); R(c, P.k, x - 5, 118, 10, 18); R(c, '#3f6b5c', x - 1, 117, 3, 9); R(c, '#5b8c78', x - 1, 115, 2, 3); R(c, PEDRA[3], x - 3, 126, 6, 8);
        for (const d of [-14, 13]) { poli(c, P.k, [[x + d - 3, 58], [x + d, 27], [x + d + 1, 27], [x + d + 4, 58]]); poli(c, PEDRA[4], [[x + d - 2, 58], [x + d, 29], [x + d + 1, 29], [x + d + 2, 58]]); R(c, PEDRA[2], x + d + 1, 38, 1, 20); }
      } else { elipse(c, PEDRA[4], x, 90, 7, 7); R(c, PEDRA[4], x - 7, 90, 14, 11); elipse(c, P.k, x, 90, 5, 5); R(c, P.k, x - 5, 90, 10, 11); elipse(c, cor, x, 90, 4, 4); R(c, cor, x - 4, 90, 8, 11); R(c, P.k, x, 86, 1, 15); R(c, P.k, x - 4, 92, 8, 1); R(c, P.k, x - 4, 97, 8, 1); }
      R(c, PEDRA[4], x - 7, 101, 15, 1); for (let k = -6; k < 8; k += 2) R(c, PEDRA[4], x + k, 102, 1, 3);
      if (porta) { elipse(c, PEDRA[4], x, 118, 8, 8); R(c, PEDRA[4], x - 8, 118, 16, 20); elipse(c, P.k, x, 118, 6, 6); R(c, P.k, x - 6, 118, 12, 20); if (i === 4) { elipse(c, P.c3, x, 119, 5, 5); R(c, P.c3, x - 5, 119, 10, 19); R(c, P.c4, x - 3, 120, 6, 18); } else { R(c, P.c0, x - 5, 119, 4, 19); R(c, P.c0, x + 1, 119, 4, 19); } }
      else if (!pav) { R(c, P.k, x - 4, 117, 8, 13); R(c, '#1c2c4c', x - 3, 118, 6, 11); R(c, P.k, x, 118, 1, 11); R(c, P.k, x - 3, 123, 6, 1); }
    });
    texto(c, 'POLITECNICO DI MILANO', 160, 72, '#2a2038', 'centro');
    const band = (x, cores) => { linha(c, P.k, x, 104, x + 4, 84); cores.forEach((k, i) => R(c, k, x - 3 + i * 2, 88 + (i === 1 ? 1 : 0), 2, 12)); };
    band(160, ['#1f8a4c', '#f4f1e6', '#c8303a']); band(69, ['#2a4a9c', '#2a4a9c', '#2a4a9c']); R(c, P.a1, 68, 94); R(c, P.a1, 66, 92); band(251, ['#f4f1e6', '#c8303a', '#f4f1e6']); R(c, '#c8303a', 248, 94, 6, 2);
    // escadaria, praça e candeeiros
    for (let i = 0; i < 3; i++) R(c, i % 2 ? PEDRA[2] : PEDRA[3], 60 - i * 8, 138 + i * 2, 200 + i * 16, 2);
    R(c, '#171229', 0, 144, 320, 10); trama(c, '#241c3c', 0, 144, 320, 6); poli(c, 'rgba(255,207,74,.25)', [[155, 144], [165, 144], [178, 151], [142, 151]]);
    for (const x of [16, 304]) { elipse(c, '#12241f', x, 126, 13, 15); elipse(c, '#1d3a30', x - 3, 122, 8, 9); }
    for (const x of [52, 268]) { brilho(c, P.a1, x, 116, 17); R(c, P.k, x - 1, 117, 2, 30); R(c, P.k, x - 3, 113, 6, 6); R(c, P.c4, x - 2, 114, 4, 4); }
  }
  // Laboratório de nanofotónica
  function laboratorio(c) {
    c.drawImage(fazerOficina(), 0, 0); const D = '#0a0916';
    R(c, D, 32, 66, 50, 13); for (const [x, h] of [[33, 10], [38, 17], [43, 25], [48, 34], [53, 26], [60, 18], [66, 11], [72, 16], [78, 9]]) { poli(c, D, [[x - 3, 79], [x, 79 - h], [x + 1, 79 - h], [x + 4, 79]]); } R(c, P.c4, 48, 43, 1, 2);
    R(c, P.c1, 56, 27, 2, 52); R(c, P.c1, 29, 52, 56, 2);
    caixa(c, 118, 60, 88, 44, '#173a35', P.c1); texto(c, 'E = hf', 124, 66, '#b9d8cc'); texto(c, 'T = e', 124, 78, '#b9d8cc'); texto(c, '-2κL'.replace('κ', 'k'), 154, 74, '#b9d8cc'); texto(c, '10 nm?', 124, 91, P.a1); linha(c, '#b9d8cc', 170, 95, 198, 95); poli(c, '#b9d8cc', [[176, 94], [184, 72], [186, 72], [194, 94]]); R(c, '#173a35', 180, 88, 10, 6);
    R(c, P.k, 222, 17, 2, 36); poli(c, P.c3, [[215, 60], [219, 52], [227, 52], [231, 60]]); R(c, P.c4, 217, 60, 12, 2); for (let i = 0; i < 32; i++) trama(c, 'rgba(255,207,74,.16)', 214 - i, 62 + i * 2, 18 + i * 2, 2, i);
    caixa(c, 184, 126, 84, 5, P.c2); R(c, P.c3, 185, 127, 82, 1); caixa(c, 189, 130, 5, 17, P.c1); caixa(c, 258, 130, 5, 17, P.c1);
    brilho(c, P.e1, 243, 117, 16); caixa(c, 238, 110, 11, 17, P.n0, P.n4); R(c, P.e1, 241, 115, 5, 5); R(c, P.br, 242, 116, 2, 2);
    poli(c, PEDRA[4], [[224, 126], [226, 119], [224, 114], [232, 114], [230, 119], [232, 126]]); R(c, P.k, 224, 119, 8, 1); R(c, P.k, 227, 112, 2, 2); R(c, P.k, 233, 116, 2, 6);   // cafeteira moka
    caixa(c, 268, 97, 49, 23, P.p); texto(c, 'VIETATO', 293, 100, P.r0, 'centro'); texto(c, 'ENTRARE', 293, 109, P.r0, 'centro');
  }
  function escuro(c) { const [f, d] = tela(320, 180); d.drawImage(fazerOficina(), 40, 20, 160, 90, 0, 0, 320, 180); c.drawImage(f, 0, 0); c.fillStyle = 'rgba(12,8,22,.66)'; c.fillRect(0, 0, 320, 180); }
  // Grande plano do telemóvel, com a cara do professor refletida
  function vidro(c) {
    escuro(c); c.fillStyle = 'rgba(8,6,18,.5)'; c.fillRect(0, 0, 320, 180); brilho(c, P.e1, 160, 82, 130, 90);
    poli(c, P.k, [[60, 151], [84, 92], [118, 80], [118, 151]]); poli(c, P.s, [[63, 151], [86, 95], [118, 83], [118, 151]]); poli(c, P.d, [[63, 151], [74, 124], [100, 151]]);
    R(c, P.k, 106, 14, 108, 137); R(c, P.n4, 108, 14, 104, 137); R(c, P.n0, 111, 14, 98, 137);
    for (const [y, l] of [[26, 70], [36, 54], [118, 60], [130, 74], [142, 48]]) { R(c, P.t1, 118, y, l, 1); R(c, P.t1, 118 + l, y, 1, 9); R(c, P.t2, 117 + l, y + 8, 3, 3); }
    for (const x of [120, 198]) { R(c, P.t1, x, 40, 1, 76); } caixa(c, 116, 20, 20, 13, P.c1, P.c2); 
    // reflexo: a cara dele, de frente, em tons de vidro
    { const x = 160, H = '#4f7f8c', h = '#86b9bd', F = '#2f5f74', f = '#3f7a8c', O = '#0c2231';
      elipse(c, F, x, 56, 21, 25); elipse(c, f, x + 3, 53, 16, 20); R(c, F, x - 7, 76, 14, 14); poli(c, h, [[x - 24, 96], [x - 7, 84], [x, 92], [x + 7, 84], [x + 24, 96]]); elipse(c, F, x - 21, 57, 3, 5); elipse(c, F, x + 21, 57, 3, 5);
      poli(c, H, [[x - 23, 54], [x - 25, 36], [x - 14, 22], [x + 6, 17], [x + 22, 25], [x + 25, 42], [x + 22, 54], [x + 17, 40], [x + 2, 34], [x - 12, 41], [x - 18, 46]]); linha(c, h, x - 17, 32, x - 4, 23, 2); linha(c, h, x + 2, 22, x + 15, 26, 2);
      for (const d of [-9, 9]) { elipse(c, '#a9dfe2', x + d, 55, 5, 6); elipse(c, O, x + d, 57, 2, 4); R(c, P.br, x + d - 1, 54, 2, 2); linha(c, H, x + d - 5, 46, x + d + 4, 45, 2); }
      R(c, F, x - 1, 60, 3, 4); elipse(c, O, x, 71, 4, 3); R(c, f, x - 4, 68, 8, 2); }
    for (let y = 15; y < 98; y += 3) R(c, 'rgba(10,9,22,.35)', 111, y, 98, 1);
    for (let i = 0; i < 12; i++) caixa(c, 143 + i * 4, 101, 3, 38, P.c3); for (let i = 0; i < 7; i++) caixa(c, 137, 108 + i * 4, 58, 3, P.c3);
    brilho(c, P.e1, 166, 120, 48, 34); caixa(c, 142, 104, 48, 32, P.n1, P.c3); trama(c, P.n2, 144, 106, 44, 28); Arte.emblema(c, 166, 115); texto(c, 'N-1', 166, 124, P.c4, 'centro');
    poli(c, 'rgba(201,251,255,.13)', [[150, 14], [176, 14], [128, 151], [111, 151], [111, 126]]);
    poli(c, P.k, [[92, 128], [128, 112], [134, 120], [130, 130], [104, 151], [84, 151]]); poli(c, P.s, [[95, 130], [127, 114], [132, 120], [128, 128], [104, 149], [88, 151]]); poli(c, '#ffe0c4', [[122, 117], [128, 115], [131, 120], [126, 123]]);     // polegar
    for (const [y, a] of [[48, 13], [66, 14], [84, 14], [102, 13]]) { caixa(c, 207, y, 17, a, P.s); R(c, P.d, 208, y + a - 3, 15, 2); R(c, P.k, 207, y + 1, 1, a - 2); }
  }
  // O telemóvel, já do tamanho de uma praça
  function mergulho(c) {
    R(c, '#2a1712', 0, 0, 320, 180); for (let y = 14; y < 152; y += 12) { R(c, '#3b2018', 0, y, 320, 1); R(c, '#4a2a1e', 0, y + 1, 320, 3); } for (let i = 0; i < 22; i++) R(c, '#1f100d', (i * 71) % 320, 16 + (i * 29) % 132, 22, 1);
    poli(c, 'rgba(6,4,16,.6)', [[66, 151], [122, 30], [240, 30], [300, 151]]);
    poli(c, P.k, [[54, 152], [114, 24], [224, 24], [286, 152]]); poli(c, P.n4, [[57, 152], [116, 26], [222, 26], [283, 152]]); poli(c, P.n0, [[64, 152], [120, 30], [218, 30], [276, 152]]);
    const X = (u, y) => 170 + (u - .5) * (98 + (y - 30) * .935);                          // coluna u (0 a 1) à altura y, em perspetiva
    for (const y of [36, 43, 52, 63, 122, 138]) linha(c, P.t1, X(.06, y), y, X(.94, y), y); for (const u of [.1, .22, .78, .9]) linha(c, P.t1, X(u, 32), 32, X(u, 150), 150);
    for (const [u, y] of [[.1, 43], [.22, 63], [.78, 52], [.9, 122], [.22, 138], [.78, 138]]) R(c, P.t2, X(u, y) - 1, y - 1, 3, 3);
    for (let i = 0; i < 8; i++) { linha(c, P.c3, X(.33 + i * .05, 68), 68, X(.33 + i * .05, 72), 72, 2); linha(c, P.c3, X(.33 + i * .05, 112), 112, X(.33 + i * .05, 118), 118, 3); }
    brilho(c, P.e1, 170, 92, 70, 36); poli(c, P.c3, [[X(.3, 72), 72], [X(.7, 72), 72], [X(.7, 112), 112], [X(.3, 112), 112]]); poli(c, P.n1, [[X(.31, 74), 74], [X(.69, 74), 74], [X(.69, 110), 110], [X(.31, 110), 110]]);
  }
  // O chip visto de cima
  function cidade(c) {
    R(c, P.n0, 0, 0, 320, 180); const a = acaso(41); R(c, P.c1, 22, 16, 276, 134); R(c, P.c3, 23, 17, 274, 132); R(c, P.k, 25, 19, 270, 128);
    for (let i = 0; i < 22; i++) for (const y of [21, 139]) { caixa(c, 29 + i * 12, y, 8, 6, P.c4, P.c1); } for (let i = 0; i < 9; i++) for (const x of [27, 285]) caixa(c, x, 31 + i * 12, 7, 8, P.c4, P.c1);
    const blocos = [[38, 31, 74, 44, 'mem'], [116, 31, 50, 26, 'log'], [170, 31, 50, 26, 'log'], [224, 31, 57, 44, 'mem'], [38, 79, 44, 56, 'log'], [86, 79, 26, 56, 'mem'], [224, 79, 57, 26, 'log'], [224, 109, 57, 26, 'mem'], [116, 111, 104, 24, 'log'], [116, 61, 104, 46, 'nuc']];
    blocos.forEach(([x, y, l, h, tipo]) => {
      R(c, tipo === 'mem' ? '#1b1a4a' : tipo === 'log' ? '#0f3640' : '#2b1240', x, y, l, h); R(c, tipo === 'nuc' ? P.m1 : P.n3, x, y, l, 1); R(c, tipo === 'nuc' ? P.m1 : P.n3, x, y, 1, h);
      if (tipo === 'mem') for (let j = 2; j < h - 1; j += 3) for (let i = 2; i < l - 1; i += 3) R(c, a() < .12 ? P.e1 : (i / 3 | 0) % 6 === 5 ? P.n1 : P.n4, x + i, y + j, 2, 1);
      else if (tipo === 'log') for (let k = 0; k < l * h / 16; k++) { const v = a() < .5; R(c, a() < .1 ? P.a1 : a() < .4 ? P.t2 : P.t1, x + 1 + a() * (l - 8), y + 1 + a() * (h - 6), v ? 1 : 2 + a() * 5, v ? 1 + a() * 4 : 1); }
    });
    brilho(c, P.m1, 168, 84, 46, 20); for (let i = 0; i < 5; i++) { const r = 20 - i * 4; elipse(c, i % 2 ? '#2b1240' : P.m1, 168, 84, r * 1.6, r * .8); } Arte.emblema(c, 168, 84);
  }
  // Camadas de cobre, em corte
  function cobre(c) {
    for (let y = 0; y < 180; y++) R(c, y % 2 ? '#0d1a2c' : '#0b1626', 0, y, 320, 1);
    const cam = [[14, 26, 66, 30], [47, 18, 44, 22], [72, 13, 30, 15], [92, 10, 22, 11], [108, 7, 16, 8], [120, 6, 12, 6], [131, 5, 10, 5], [141, 5, 8, 4]];
    cam.forEach(([y, h, passo, larg], i) => {
      R(c, '#16304a', 0, y - 2, 320, 1);
      for (let x = (i * 13) % passo - passo; x < 320; x += passo) {
        if (Math.abs(x + larg / 2 - 160) < 24) continue;                                  // o poço por onde ele cai
        if (i % 2) { R(c, P.k, x, y, larg, h); R(c, P.c2, x + 1, y + 1, larg - 2, h - 2); R(c, P.c4, x + 1, y + 1, larg - 2, 1); R(c, P.c1, x + 1, y + h - 2, larg - 2, 1); }
        else { R(c, P.k, x, y, larg, h); R(c, P.c3, x + 1, y + 1, larg - 2, h - 2); R(c, P.c4, x + 2, y + 2, Math.max(1, larg - 8), 1); if (h > 9) trama(c, P.c2, x + 2, y + h - 6, larg - 4, 4); }
        const n = cam[i + 1]; if (n && ((x / passo | 0) + i) % 2 === 0) { const v = Math.max(2, larg * .3 | 0), X = x + (larg - v) / 2; R(c, P.k, X - 1, y + h, v + 2, n[0] - y - h); R(c, P.c2, X, y + h, v, n[0] - y - h); R(c, P.c3, X, y + h, 1, n[0] - y - h); }
      }
    });
    brilho(c, P.e1, 160, 148, 40, 22);
  }
  function rede(c, x, y, l, a, cor, cor2) { for (let j = 0; j < a; j += 4) for (let i = (j >> 2) % 2 * 3; i < l; i += 6) { R(c, cor, x + i, y + j, 2, 1); R(c, cor2, x + i, y + j + 1, 1, 1); } }   // átomos de silício
  function cristal(c, x, y, l, a, claro, medio, fundo) {                                    // fonte ou dreno: cresce em losango
    poli(c, P.k, [[x, y - 1], [x + l / 2 + 1, y + a / 2], [x, y + a + 1], [x - l / 2 - 1, y + a / 2]]); poli(c, medio, [[x, y], [x + l / 2, y + a / 2], [x, y + a], [x - l / 2, y + a / 2]]);
    poli(c, claro, [[x, y], [x, y + a / 2], [x - l / 2, y + a / 2]]); poli(c, fundo, [[x, y + a / 2], [x + l / 2, y + a / 2], [x, y + a]]); linha(c, P.br, x - 1, y + 2, x - l / 2 + 3, y + a / 2 - 1);
  }
  // Avenida de transístores
  function avenida(c) {
    R(c, '#0a0c1e', 0, 0, 320, 180); const hx = 160, hy = 78; brilho(c, P.e1, hx, hy, 90, 40); brilho(c, P.m1, hx, hy, 30, 18);
    for (let i = 0; i < 7; i++) { const u = (i - 3) * 70; poli(c, P.c1, [[hx + u * .06, 60], [hx + u * .06 + 1, 60], [hx + u * 1.9 + 34, 14], [hx + u * 1.9, 14]]); poli(c, P.c3, [[hx + u * .06, 60], [hx + u * .06 + 1, 60], [hx + u * 1.9 + 9, 14], [hx + u * 1.9, 14]]); }                                  // teto de cobre
    for (let y = 84; y < 152; y++) { const k = (y - 78) / 74; R(c, k < .25 ? '#121c40' : '#182450', 0, y, 320, 1); }
    for (let j = 0; j < 15; j++) { const k = Math.pow((j + 1) / 15, 1.9), y = 82 + k * 70; for (let i = -24; i <= 24; i++) { const x = hx + (i + (j % 2) / 2) * (2 + k * 15); if (x > 0 && x < 320) R(c, k > .4 ? '#3c56a8' : '#26376f', x, y, 1 + (k > .3) + (k > .7), 1 + (k > .6)); } }
    for (const u of [-2.4, -.8, .8, 2.4]) { poli(c, '#33519c', [[hx + u * 4, 82], [hx + u * 4 + 1, 82], [hx + u * 62 + 15, 152], [hx + u * 62 - 15, 152]]); poli(c, '#6d95e0', [[hx + u * 4, 82], [hx + u * 4 + 1, 82], [hx + u * 62 - 9, 152], [hx + u * 62 - 15, 152]]); }                           // aletas de silício
    for (const k of [.1, .17, .28, .46, .76, 1.25]) {                                      // portas em arco, cada vez mais perto
      const l = 300 * k, top = hy - 92 * k, ch = hy + 56 * k, pil = 46 * k, e = Math.max(1, 5 * k), t = k < .2 ? ['#1c1a44', '#2a2760', P.t1] : k < .4 ? [P.n2, P.n3, P.t2] : [P.n3, P.n4, P.e1];
      for (const s of [-1, 1]) { const x = s < 0 ? hx - l / 2 - pil : hx + l / 2; R(c, P.k, x - 1, top, pil + 2, ch - top); R(c, t[0], x, top, pil, ch - top); R(c, t[1], x, top, e, ch - top); R(c, t[2], s < 0 ? x + pil - e : x, top + 28 * k, Math.max(1, e / 2), ch - top - 28 * k); for (let y = top + 34 * k; y < ch - 4; y += 22 * k) { R(c, P.c3, x + pil / 2 - e / 2, y, e, e); } }
      R(c, P.k, hx - l / 2 - pil, top - 1, l + pil * 2, 30 * k); R(c, t[0], hx - l / 2 - pil, top, l + pil * 2, 27 * k); R(c, t[1], hx - l / 2 - pil, top, l + pil * 2, e); R(c, t[2], hx - l / 2, top + 27 * k, l, Math.max(1, e / 2));
    }
    elipse(c, P.t1, 160, 140, 18, 5); elipse(c, P.t0, 160, 140, 14, 3);
    R(c, P.br, 262, 145, 40, 1); R(c, P.br, 262, 143, 1, 5); R(c, P.br, 301, 143, 1, 5); texto(c, '20 nm', 282, 134, P.br, 'centro', 1, P.k);
  }
  // O lobby: três transístores a 45 nm uns dos outros (nó de 2 nm, slides da semana 1)
  function lobby(c) {
    R(c, '#0b1024', 0, 0, 320, 180); for (let y = 16; y < 52; y += 2) R(c, '#0e1730', 0, y, 320, 1);
    R(c, P.k, 0, 17, 320, 12); R(c, P.c2, 0, 18, 320, 10); R(c, P.c4, 0, 19, 320, 1); R(c, P.c1, 0, 26, 320, 2); for (let x = 8; x < 320; x += 24) R(c, P.c3, x, 22, 9, 1);                   // fio M2, ao comprido
    for (let i = 0; i < 9; i++) { const x = -10 + i * 40; R(c, P.k, x, 34, 20, 12); R(c, P.c3, x + 1, 35, 18, 10); R(c, P.c4, x + 2, 36, 12, 1); trama(c, P.c2, x + 2, 40, 16, 4); if (i % 2) { R(c, P.k, x + 6, 28, 8, 7); R(c, P.c2, x + 7, 28, 6, 7); R(c, P.c4, x + 7, 28, 1, 7); } }          // fios M1, de topo, a cada 20 nm
    // parede: óxido entre transístores
    R(c, '#101b38', 0, 48, 320, 50); trama(c, '#142347', 0, 48, 320, 50);
    const PX = [70, 160, 250], COR = [[P.e0, P.e1, P.e2], [P.v0, P.v1, '#d9ffe4'], [P.m0, P.m1, P.m2]];
    for (const x of [25, 115, 205, 295]) { R(c, P.k, x - 5, 45, 10, 24); R(c, P.cz, x - 4, 45, 8, 24); R(c, P.n5, x - 4, 45, 2, 24); cristal(c, x, 64, 36, 34, '#8fe0d0', '#3f9c98', '#1d5a68'); }     // contactos e cristais
    // chão: silício com os átomos à vista, valas de óxido e aletas que saem de cada porta
    R(c, '#1a2652', 0, 98, 320, 82); { const q = acaso(77); R(c, '#101a30', 0, 98, 320, 82); for (let i = 0; i < 900; i++) R(c, i % 3 ? '#1b2a48' : '#263a5c', q() * 320, 100 + q() * 80, 1 + (i % 7 === 0), 1); for (const x of [70, 160, 250]) { R(c, P.k, x - 26, 98, 52, 82); R(c, '#1e2d62', x - 25, 98, 50, 82); rede(c, x - 25, 101, 50, 78, '#4360b4', '#2b4080'); R(c, '#4f74c8', x - 25, 98, 1, 82); } } R(c, P.k, 0, 97, 320, 1); R(c, '#4f74c8', 0, 98, 320, 1);
    PX.forEach((x, i) => {
      for (const d of [-9, 3]) { R(c, P.k, x + d - 1, 98, 8, 82); R(c, '#4d74c4', x + d, 98, 6, 82); R(c, '#9cc0f6', x + d, 98, 2, 82); R(c, '#2c4684', x + d + 5, 98, 1, 82); }                 // aletas de 3 nm a sair da porta
      R(c, P.k, x - 23, 46, 46, 53); R(c, P.n3, x - 22, 47, 44, 51); R(c, P.n4, x - 22, 47, 3, 51); R(c, P.n2, x + 18, 47, 4, 51); R(c, P.c3, x - 22, 47, 44, 2); R(c, P.c1, x - 22, 95, 44, 3);     // a porta (gate)
      R(c, P.k, x - 4, 44, 8, 4); R(c, P.c2, x - 3, 40, 6, 8); R(c, P.c4, x - 3, 40, 1, 8);
      elipse(c, P.c3, x, 70, 17, 15); R(c, P.c3, x - 17, 70, 34, 28); elipse(c, P.e2, x, 70, 15, 13); R(c, P.e2, x - 15, 70, 30, 28); elipse(c, P.k, x, 71, 14, 13); R(c, P.k, x - 14, 71, 28, 27);         // óxido fino a brilhar à volta da passagem
      for (const [a, b] of [[-19, 54], [17, 54], [-19, 86], [17, 86]]) R(c, P.c4, x + a, b, 2, 2);
      caixa(c, x - 6, 50, 12, 11, P.c1, P.c3); texto(c, String(i + 1), x - 2, 52, P.c4); brilho(c, COR[i][1], x, 100, 26, 8);
    });
    // 1: máscara e camadas de litografia (cores do nível 1); 2: nanopilares e luz; 3: malha de memristores
    for (const [x, l] of [[56, 5], [67, 7], [80, 4]]) { R(c, P.c3, x, 71, l, 3); R(c, P.c4, x, 71, l, 1); R(c, '#e09132', x, 82, l, 5); R(c, '#f5d29b', x, 82, l, 1); }                       // máscara e resina já aberta
    R(c, '#1d63b8', 56, 87, 28, 6); R(c, P.e2, 56, 87, 28, 1); R(c, '#7d8590', 56, 93, 28, 5);
    for (let k = 0; k < 7; k++) { const h = 9 + (k * 5) % 12; R(c, P.t2, 148 + k * 4, 98 - h, 2 + k % 2, h); R(c, P.e2, 148 + k * 4, 98 - h, 1, h); } linha(c, P.v0, 160, 88, 151, 63, 3); linha(c, P.br, 160, 88, 151, 63); linha(c, P.v0, 160, 88, 170, 63, 3); linha(c, P.br, 160, 88, 170, 63);
    for (let k = 0; k < 4; k++) { R(c, P.c3, 238, 67 + k * 9, 25, 2); R(c, P.c2, 240 + k * 7, 62, 2, 36); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) R(c, (i * 3 + j * 5) % 4 === 0 ? P.m2 : P.m1, 239 + i * 7, 66 + j * 9, 4, 4); 
    // a casa do amigo: um nanotubo de carbono
    Arte.sombra(c, 34, 150, 31); elipse(c, P.k, 34, 132, 30, 24); R(c, P.k, 4, 132, 60, 18); elipse(c, '#23263c', 34, 132, 28, 22); R(c, '#23263c', 6, 132, 56, 17);
    c.save(); c.beginPath(); c.ellipse(34, 132, 28, 22, 0, Math.PI, 0); c.rect(6, 132, 56, 17); c.clip(); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const x = 4 + i * 8 + (j % 2) * 4, y = 110 + j * 5; linha(c, '#6a7196', x, y, x + 4, y - 2); linha(c, '#6a7196', x + 4, y - 2, x + 8, y); linha(c, '#6a7196', x, y, x, y + 3); R(c, P.n5, x, y); } c.restore();
    elipse(c, P.k, 36, 137, 14, 14); R(c, P.k, 22, 137, 28, 13); elipse(c, '#4a2a1c', 36, 138, 12, 12); R(c, '#4a2a1c', 24, 138, 24, 11); brilho(c, P.a1, 36, 140, 14); R(c, P.a1, 34, 128, 4, 4); R(c, P.k, 35, 126, 2, 2); caixa(c, 25, 144, 13, 5, P.m0); R(c, P.p, 25, 143, 5, 3);
    for (let i = 0; i < 10; i++) R(c, P.p, 9 + i % 5 * 2, 130 + (i / 5 | 0) * 7, 1, 5); linha(c, P.p, 8, 134, 18, 131); linha(c, P.p, 8, 141, 18, 138);                                               // dez riscos, dez anos
    // plataforma de chegada e emblema
    elipse(c, P.k, 160, 160, 27, 10); elipse(c, P.c2, 160, 160, 26, 9); elipse(c, P.t0, 160, 160, 23, 7); elipse(c, P.e0, 160, 160, 15, 4); elipse(c, P.t0, 160, 160, 12, 3);
    // defeito: um átomo estranho no meio da rede, que ele estuda
    for (const [x, y] of [[262, 146], [268, 143], [274, 146], [268, 149]]) R(c, '#9cc0f6', x, y, 2, 2); brilho(c, P.a1, 269, 147, 8); R(c, P.a1, 268, 146, 3, 3); caixa(c, 280, 138, 16, 13, P.c1, P.c3); R(c, P.e1, 283, 141, 10, 1); R(c, P.e1, 283, 144, 6, 1); R(c, P.e1, 283, 147, 8, 1);
 R(c, P.br, 268, 174, 40, 1); R(c, P.br, 268, 172, 1, 5); R(c, P.br, 307, 172, 1, 5); texto(c, '20 nm', 288, 163, P.br, 'centro', 1, P.k);
  }

  // Mesa ótica: o laser de alta potência, os espelhos e o suporte onde vai ficar o telemóvel
  function mesa(c) {
    R(c, '#15101f', 0, 0, 320, 180); for (let y = 14; y < 118; y += 10) for (let x = (y / 10 & 1) * 12 - 12; x < 320; x += 24) R(c, '#1c1629', x, y, 23, 9);
    Arte.cano(c, 0, 18, 320, 5); for (const x of [40, 214]) Arte.cano(c, x, 23, 5, 50);
    caixa(c, 58, 30, 92, 36, P.k, P.r1); texto(c, 'DANGER', 104, 36, P.r1, 'centro', 2); texto(c, 'CLASS 4 LASER', 104, 54, P.p, 'centro');
    R(c, P.k, 0, 116, 320, 35); R(c, P.n4, 0, 117, 320, 4); R(c, P.n5, 0, 117, 320, 1); R(c, P.n2, 0, 121, 320, 30); for (let x = 4; x < 320; x += 8) R(c, P.n1, x, 119, 2, 1); for (let x = 6; x < 320; x += 12) for (let y = 126; y < 150; y += 7) elipse(c, P.n1, x + (y % 2) * 6, y, 3, 2);
    laser(c, 176, 76); for (const x of [150]) { R(c, P.k, x - 2, 96, 5, 21); R(c, P.c3, x - 1, 96, 3, 20); caixa(c, x - 5, 80, 11, 17, P.c2); R(c, P.e2, x - 3, 82, 7, 13); }
    suporte(c, 92, 117);
  }
  function suporte(c, x, y) { R(c, P.k, x - 8, y - 5, 17, 6); R(c, P.c2, x - 7, y - 4, 15, 4); R(c, P.k, x - 2, y - 12, 5, 8); R(c, P.c3, x - 1, y - 12, 3, 8); R(c, P.k, x - 9, y - 15, 19, 4); R(c, P.c3, x - 8, y - 14, 17, 2); }
  // O laser: tubo de latão com bobinas e um cristal de safira. (x, y) é a ponta por onde sai o feixe.
  function laser(c, x, y) {
    caixa(c, x + 14, y - 16, 134, 34, P.c1); R(c, P.c3, x + 15, y - 15, 132, 2); R(c, P.c0, x + 15, y + 13, 132, 4); for (let i = 0; i < 6; i++) { caixa(c, x + 24 + i * 20, y - 20, 8, 42, P.c2); R(c, P.c4, x + 25 + i * 20, y - 19, 2, 40); }
    poli(c, P.k, [[x - 2, y - 5], [x + 15, y - 12], [x + 15, y + 14], [x - 2, y + 7]]); poli(c, P.c3, [[x, y - 3], [x + 14, y - 10], [x + 14, y + 12], [x, y + 5]]); R(c, P.e1, x - 1, y - 2, 2, 7);
    caixa(c, x + 34, y - 8, 6, 18, P.n0); R(c, '#ff7a9c', x + 35, y - 6, 4, 14); caixa(c, x + 74, y - 8, 6, 18, P.n0); R(c, '#ff7a9c', x + 75, y - 6, 4, 14);
    for (const d of [22, 120]) { R(c, P.k, x + d, y + 18, 10, 24); R(c, P.c2, x + d + 1, y + 18, 8, 22); }
  }
  // Painel de comando do laser, em grande plano
  function painel(c) {
    R(c, '#1a1210', 0, 0, 320, 180); R(c, P.k, 24, 20, 236, 126); R(c, P.c1, 26, 22, 232, 122); R(c, P.c2, 28, 24, 228, 118); trama(c, P.c1, 28, 96, 228, 46); R(c, P.c4, 28, 24, 228, 1);
    for (const [x, y] of [[33, 29], [249, 29], [33, 135], [249, 135]]) { elipse(c, P.k, x, y, 3); elipse(c, P.c4, x, y, 2); }
    caixa(c, 44, 30, 118, 12, P.k, P.c3); texto(c, 'PEAK POWER', 103, 33, P.c4, 'centro');
    elipse(c, P.k, 103, 100, 53, 51); elipse(c, P.c3, 103, 100, 51, 49); elipse(c, P.p, 103, 100, 46, 44); R(c, P.c2, 44, 118, 118, 24); R(c, P.c1, 44, 142, 118, 2); R(c, P.k, 44, 144, 118, 2); R(c, '#1a1210', 44, 146, 118, 8); R(c, P.k, 52, 117, 102, 2);
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 + i / 10), g = i > 7 ? P.r1 : P.k; linha(c, g, 103 + Math.cos(a) * 34, 113 + Math.sin(a) * 46, 103 + Math.cos(a) * 40, 113 + Math.sin(a) * 53, i % 5 ? 1 : 2); } texto(c, 'LOW', 64, 107, P.k); texto(c, 'MAX', 126, 107, P.r0);
    caixa(c, 176, 34, 72, 26, P.k, P.c3); caixa(c, 176, 68, 72, 12, P.k, P.c3); texto(c, 'PULSE 30 fs', 212, 71, P.p, 'centro');
  }

  const feitos = {}, TODOS = { oficina: null, polimi, laboratorio, escuro, vidro, mergulho, cidade, cobre, avenida, lobby, mesa, painel };
  function de(nome) { if (!feitos[nome]) { const [f, c] = tela(320, 180); TODOS[nome](c); feitos[nome] = f; } return feitos[nome]; }
  // Prepara um cenário por chamada (o título chama isto), para a cutscene não soluçar.
  function aquecer() { const n = Object.keys(TODOS).find(k => TODOS[k] && !feitos[k]); if (n) de(n); }
  return { de, aquecer, brilho, laser, suporte };
})();
