// CUTSCENES DO TRISTAN. Guião: memoria/HISTORIA.md. Planos lado a lado: testes/keyframes_tristan.html
// `memoria` passa quando se ganha o nível 2 (Motor.concluir(2)); `autor` passa ao entrar na porta 3 do lobby.
window.Tristan = (() => {
  const { P, R, caixa, linha, elipse, poli, trama, tela, comContorno, silhueta, texto, acaso } = Pixel;
  const { Falas, faixa, retrato, telemovel, raio, frente, TX, TY } = Cutscene.pecas, { brilho } = Cenarios;
  const T = '#a87848', H = '#cf9f68', U = '#7d5532', B = '#b98455', V = '#7a3148', Z = '#4d1d33', CASTANHO = '#5a3218';   // cores do Tristan, iguais às de arte.js

  // O Tristan em grande plano, virado para a direita: mais alto e mais magro do que o Stivardo.
  function grande(c, { braco = 0, mao = 'nada', susto = false, alianca = false, fato = false } = {}) {
    const V = fato ? P.n3 : '#7a3148', Z = fato ? P.n1 : '#4d1d33';                          // no casamento, fato escuro
    poli(c, Z, [[19, 63], [27, 54], [46, 54], [52, 62], [54, 131], [17, 131]]); poli(c, V, [[28, 56], [46, 54], [52, 62], [54, 131], [27, 131]]);      // casaco
    poli(c, '#e9e4d8', [[35, 53], [46, 53], [43, 88], [40, 88]]); poli(c, '#a9a6b8', [[35, 53], [38, 53], [41, 88], [40, 88]]);                        // camisa
    poli(c, Z, [[30, 55], [35, 54], [40, 90], [35, 72]]); poli(c, Z, [[47, 54], [51, 61], [46, 74], [42, 90]]); linha(c, Z, 41, 90, 41, 131);
    for (const y of [98, 110, 122]) { R(c, P.c3, 44, y, 3, 3); R(c, P.c4, 44, y, 1, 1); }
    if (alianca) { linha(c, P.c4, 34, 66, 34, 74); elipse(c, P.c4, 34, 78, 4, 4); elipse(c, Z, 34, 78, 2, 2); R(c, P.br, 32, 75, 2, 1); }                 // a argola, ao peito
    poli(c, P.d, [[33, 44], [45, 44], [45, 54], [40, 58], [34, 54]]); poli(c, P.s, [[38, 46], [45, 46], [45, 53], [41, 57]]);                               // pescoço
    linha(c, P.c1, 29, 54, 50, 56, 2); for (const x of [36, 46]) { elipse(c, P.k, x, 57, 6, 5); elipse(c, P.c3, x, 57, 5, 4); elipse(c, '#2e9e6b', x, 57, 3, 3); R(c, P.e2, x - 2, 55, 2, 1); }      // óculos ao pescoço
    elipse(c, P.s, 39, 31, 13, 17); R(c, P.s, 51, 33, 3, 3); R(c, P.d, 51, 36, 2, 1);                                                                       // cara e nariz
    poli(c, B, [[26, 32], [29, 33], [31, 39], [39, 40], [44, 38], [51, 38], [51, 43], [47, 49], [40, 51], [32, 47], [27, 41]]); poli(c, U, [[26, 34], [28, 41], [33, 47], [40, 51], [40, 49], [34, 45], [29, 39]]);   // barba curta
    for (const [x, y] of [[33, 42], [36, 44], [39, 47], [43, 47], [46, 46], [37, 41], [48, 42]]) R(c, H, x, y);
    elipse(c, P.s, 27, 33, 3, 4); R(c, P.d, 26, 32, 2, 3);
    if (susto) { elipse(c, P.br, 40, 29, 4, 5); elipse(c, P.br, 49, 29, 3, 5); R(c, P.k, 41, 28, 2, 3); R(c, P.k, 49, 28, 2, 3); R(c, U, 37, 21, 6, 2); R(c, U, 46, 21, 5, 2); elipse(c, P.k, 46, 44, 3, 3); }
    else { R(c, P.br, 37, 27, 6, 6); R(c, P.br, 46, 27, 5, 6); R(c, CASTANHO, 39, 28, 4, 5); R(c, CASTANHO, 48, 28, 3, 5); R(c, P.k, 40, 29, 2, 3); R(c, P.k, 49, 29, 1, 3); R(c, P.br, 40, 28); R(c, P.k, 37, 26, 6, 1); R(c, P.k, 46, 26, 5, 1); linha(c, U, 36, 23, 42, 22, 2); linha(c, U, 47, 22, 51, 23, 2); R(c, '#8a4638', 42, 43, 6, 1); }
    poli(c, U, [[25, 35], [22, 20], [28, 9], [40, 4], [51, 7], [54, 16], [52, 23], [46, 19], [37, 20], [32, 23], [30, 32], [28, 35]]);                      // cabelo
    poli(c, T, [[25, 29], [24, 19], [30, 10], [41, 5], [50, 8], [53, 15], [51, 20], [45, 16], [36, 18], [30, 22], [28, 29]]);
    linha(c, H, 29, 15, 37, 9, 2); linha(c, H, 41, 8, 49, 11); linha(c, U, 35, 17, 43, 12); linha(c, U, 27, 25, 30, 18);
    if (mao === 'baixo') { poli(c, Z, [[20, 62], [28, 60], [28, 104], [21, 104]]); poli(c, V, [[23, 62], [29, 60], [29, 102], [24, 102]]); poli(c, P.s, [[22, 104], [29, 103], [29, 112], [24, 113]]); return; }
    const mx = 58, my = 82 - braco * 18;
    poli(c, Z, [[22, 62], [31, 59], [42, my + 4], [35, my + 10]]); poli(c, V, [[25, 60], [33, 59], [43, my + 1], [37, my + 7]]); poli(c, V, [[37, my + 1], [43, my - 1], [mx - 4, my], [mx - 4, my + 7], [39, my + 9]]); R(c, Z, 39, my + 7, mx - 43, 2);
    poli(c, P.s, [[mx - 4, my], [mx + 4, my - 4], [mx + 8, my - 2], [mx + 6, my + 6], [mx - 4, my + 7]]); R(c, P.d, mx - 3, my + 5, 8, 2);
    if (mao === 'anel') { const x = mx + 6, y = my - 13; elipse(c, P.c2, x, y, 8, 8); elipse(c, P.c4, x, y, 7, 7); elipse(c, P.n0, x, y, 5, 5); R(c, P.br, x - 5, y - 4, 2, 3); R(c, P.s, x - 3, y + 5, 3, 7); R(c, P.s, x + 1, y + 5, 2, 6); poli(c, P.e2, [[x - 3, y - 10], [x + 3, y - 10], [x + 1, y - 6], [x - 1, y - 6]]); }
    else for (let i = 0; i < 3; i++) R(c, P.s, mx + 2 + i * 3, my - 9 + i, 2, 8);
  }
  const figura = o => { const [f, c] = tela(120, 132); grande(c, o); return f; };
  const tristan = (c, x, y, o) => comContorno(c, x, y, 120, 132, d => grande(d, o));

  // Peças
  function balao(c, x, y, linhas, cor = P.n3, tinta = P.p) { const l = Math.max(...linhas.map(s => s.length)) * 6 + 7, a = linhas.length * 10 + 4; caixa(c, x, y, l, a, cor); linhas.forEach((s, i) => texto(c, s, x + 4, y + 4 + i * 10, tinta)); return a; }
  function monitor(c, x, y, l, a) { R(c, P.k, x + l / 2 - 9, y + a, 18, 9); R(c, P.c1, x + l / 2 - 8, y + a, 16, 8); caixa(c, x - 6, y - 6, l + 12, a + 12, P.c1); R(c, P.c3, x - 5, y - 5, l + 10, 1); caixa(c, x - 2, y - 2, l + 4, a + 4, P.n0, P.c3); for (const [i, j] of [[-4, -4], [l + 2, -4], [-4, a + 2], [l + 2, a + 2]]) R(c, P.c4, x + i, y + j, 2, 2); for (let j = 0; j < a; j += 3) R(c, P.n1, x, y + j, l, 1); }
  // Cristal de mudança de fase: à esquerda desordenado, à direita em rede. A luz lê a diferença.
  function cristal(c, x, y) {
    const F = [[x, y - 34], [x + 23, y - 16], [x + 23, y + 16], [x, y + 34], [x - 23, y + 16], [x - 23, y - 16]], G = [[x, y - 32], [x + 21, y - 15], [x + 21, y + 15], [x, y + 32], [x - 21, y + 15], [x - 21, y - 15]];
    poli(c, P.k, F); poli(c, '#1d5a68', G); poli(c, '#3f9c98', [[x, y - 32], [x + 21, y - 15], [x + 21, y + 15], [x, y + 32]]); linha(c, P.br, x + 1, y - 30, x + 19, y - 15); linha(c, '#8fe0d0', x - 20, y - 14, x - 2, y - 30);
    const a = acaso(9); for (let i = 0; i < 26; i++) { const u = a() * 18, v = (a() - .5) * (58 - u * 1.6); R(c, '#8fe0d0', x - 2 - u, y + v, 2, 2); }
    for (let i = 0; i < 4; i++) for (let j = -6; j <= 6; j++) if (Math.abs(j) * 4 < 28 - i * 3.6) R(c, P.br, x + 3 + i * 5, y + j * 4, 2, 2);
  }
  // O olho da IA: uma malha de memristores em que os cruzamentos acesos desenham um olho.
  // abre: 0 fechado, 1 aberto. vira: para que lado olha a pupila.
  function olho(c, x, y, { passo = 8, abre = 1, vira = 0 } = {}) {
    const L = 11, A = 6, s = passo > 6 ? 4 : 2; for (let i = -L; i <= L; i++) R(c, P.c0, x + i * passo, y - A * passo - 3, 2, A * 2 * passo + 8); for (let j = -A; j <= A; j++) R(c, P.c1, x - L * passo - 3, y + j * passo, L * 2 * passo + 8, 2);
    for (let i = -L; i <= L; i++) for (let j = -A; j <= A; j++) {
      const borda = Math.abs(j) - 5.8 * abre * (1 - Math.pow(Math.abs(i) / 10.6, 1.5)), r = Math.hypot(i - vira, j);
      const cor = Math.abs(borda) < .75 && Math.abs(i) < L ? P.m1 : borda >= 0 ? null : r < 1.3 ? P.br : r < 2.3 ? P.k : r < 3.7 ? P.m2 : P.m0;
      if (cor) { R(c, P.k, x + i * passo - 2, y + j * passo - 2, s + 2, s + 2); R(c, cor, x + i * passo - 1, y + j * passo - 1, s, s); }
    }
  }
  const feitos = {}, fundo = (nome, fazer) => { if (!feitos[nome]) { const [f, c] = tela(320, 180); fazer(c); feitos[nome] = f; } return feitos[nome]; };   // o que não mexe desenha-se uma vez
  const por = (c, nome, fazer) => c.drawImage(fundo(nome, fazer), 0, 0);
  const entre = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  const passado = (c, x = 8) => { por(c, 'passado', d => trama(d, 'rgba(255,207,74,.13)', 0, 14, 320, 136)); caixa(c, x, 20, 82, 12, P.k, P.c2); texto(c, '10 YEARS AGO', x + 41, 23, P.c4, 'centro'); };   // marca de recordação
  function feixe(c, x0, y0, x1, y1) { linha(c, P.v0, x0, y0, x1, y1, 5); linha(c, P.br, x0, y0, x1, y1, 1); }
  function vigia(c, x, y, k) { R(c, P.k, x + 11, y + 20, 8, 5); caixa(c, x, y, 30, 20, P.c1); caixa(c, x + 2, y + 2, 26, 16, P.n0); const r = Math.round(6 * k); if (r > 0) { elipse(c, P.m0, x + 15, y + 10, r + 4, Math.max(1, r)); elipse(c, P.m2, x + 15, y + 10, Math.max(1, r - 2)); R(c, P.br, x + 14, y + 9, 2, 2); } }   // o ecrã da IA, ao longe, em forma de olho
  function chaoNucleo(c) { R(c, P.k, 0, 134, 320, 17); R(c, '#3d2442', 0, 135, 320, 15); R(c, P.c3, 0, 135, 320, 1); }

  // Cada plano é [título, duração em segundos, desenhar(c, q, t)]. q é o tempo dentro do plano.
  // ----- 1. "The memory", no fim do nível 2 -----
  const MEMORIA = [
    ['1.1 The light reads the crystal', 4.4, (c, q, t) => {
      por(c, 'floresta', d => {
        d.drawImage(Arte.abismo(2).f, 0, 0); const a = acaso(5); for (let i = 0; i < 46; i++) { const x = i * 7 + a() * 3, h = 24 + a() * 40; R(d, P.k, x - 1, 150 - h - 1, 6, h + 1); R(d, P.t1, x, 150 - h, 4, h); R(d, P.t2, x, 150 - h, 1, h); R(d, P.t2, x, 150 - h, 4, 1); }
        for (let i = 0; i < 9; i++) { const h = 8 + i * 2; R(d, P.k, 250 + i * 7, 138 - h, 5, h + 1); R(d, P.e2, 251 + i * 7, 139 - h, 1, h); R(d, P.t2, 252 + i * 7, 139 - h, 2, h); } R(d, P.k, 246, 138, 70, 4); R(d, P.c3, 247, 139, 68, 2);   // metassuperfície
      });
      const sobe = entre(0, 1, (q - .3) / .4), vai = entre(0, 1, (q - .7) / .5), le = q > 1.2;
      if (le) por(c, 'halo', d => brilho(d, '#8fe0d0', 206, 72, 74, 62));
      if (sobe > 0) feixe(c, 282, 149, 282, entre(149, 130, sobe)); if (vai > 0) feixe(c, 282, 128, entre(282, 224, vai), entre(128, 84, vai));
      c.drawImage(fundo('cristal', d => { cristal(d, 206, 72); Cenarios.suporte(d, 206, 122); R(d, P.k, 203, 122, 7, 28); R(d, P.c2, 204, 122, 5, 28); }), 0, 0);
      if (le) for (let i = 0; i < 9; i++) { const a = 2.2 + i * .24, r = 34 + (t * 14 + i * 3) % 8; linha(c, i % 2 ? '#8fe0d0' : P.br, 206 + Math.cos(a) * r, 72 + Math.sin(a) * (r + 6), 206 + Math.cos(a) * (r + 9), 72 + Math.sin(a) * (r + 15)); }
      tristan(c, 62, 19, { braco: entre(.1, 1, (q - 1.4) / .8), alianca: true }); faixa(c, 'r', q < 1.4 ? '' : 'I know this light. Why do I know this light?');
      if (q > 3.9) { const r = (q - 3.9) * 420; elipse(c, P.e2, 206, 72, r, r); faixa(c, 'r', 'I know this light. Why do I know this light?'); }                                                              // a luz enche o ecrã uma vez
    }],
    ['1.2 The thesis', 6, (c, q, t) => {                                                     // quem ele era e o que fazia, sem dizer a palavra "AI"
      por(c, 'tese', d => {
        d.drawImage(Cenarios.de('escuro'), 0, 0); brilho(d, P.m1, 204, 74, 84, 62); monitor(d, 148, 34, 112, 74);
        R(d, P.k, 136, 124, 184, 26); R(d, P.c2, 136, 125, 184, 4); R(d, P.c3, 136, 125, 184, 1); R(d, P.c1, 136, 129, 184, 21); caixa(d, 166, 117, 76, 9, P.n3); for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) R(d, P.n5, 170 + i * 6, 119 + j * 3, 4, 2);
        for (const [y, k] of [[118, P.t1], [111, P.c2]]) { caixa(d, 272, y, 44, 7, k); R(d, P.p, 313, y + 1, 2, 5); } caixa(d, 270, 85, 47, 26, P.r0); R(d, P.r1, 271, 86, 45, 1); R(d, P.p, 314, 87, 2, 23); texto(d, 'PhD', 292, 89, P.c4, 'centro'); texto(d, 'THESIS', 292, 99, P.c4, 'centro');       // a tese, em cima de dois livros
        texto(d, 'ERROR', 153, 38, P.m1); R(d, P.n4, 152, 50, 1, 32); R(d, P.n4, 152, 82, 62, 1);
      });
      linha(c, P.k, 256, 122, 262, 116, 2); linha(c, P.c3, 256, 121, 262, 115); telemovel(c, 245, 84, t % 1.2 < .6);                                             // o telemóvel que ele está a construir, aberto e ligado ao ecrã
      const n = Math.floor(entre(2, 58, q / 3.4)); for (let i = 0; i < n; i++) R(c, P.m2, 154 + i, 52 + 27 * (1 - Math.exp(-i / 13)) + Math.sin(i * 1.9) * 2 * Math.exp(-i / 22), 2, 2);                       // o erro a descer: está a aprender
      [P.r1, P.n2, P.e1].forEach((k, i) => { elipse(c, P.c3, 236, 46 + i * 15, 5); elipse(c, P.k, 236, 46 + i * 15, 4); elipse(c, k, 236, 46 + i * 15, 3); });                                                       // o padrão que lhe mostra: o emblema
      const M = 'Hello, Tristan.'; if (q > 3.6) texto(c, M.slice(0, Math.floor((q - 3.6) * 16)), 153, 94, P.m2); if (t % .8 < .5) R(c, P.m2, 153 + (q > 3.6 ? Math.min(M.length, Math.floor((q - 3.6) * 16)) * 6 : 0), 94, 4, 7);      // responde sozinha
      passado(c); tristan(c, 74, 19, { braco: entre(.1, .3, q / .6) });
      q < 2.6 ? faixa(c, '', q < .3 ? '' : 'Tristan, PhD student. Building his own phone.') : faixa(c, 'r', 'One more night, and it will know me by heart.');
    }],
    ['1.3 Saturday', 4.2, (c, q, t) => {
      por(c, 'sabado', d => {
        d.drawImage(Cenarios.de('escuro'), 0, 0); brilho(d, P.a1, 140, 60, 60, 46);
        caixa(d, 206, 22, 84, 66, P.p); R(d, P.r0, 207, 23, 82, 11); texto(d, 'THIS MONTH', 248, 25, P.br, 'centro');                                              // calendário
        'MTWTFSS'.split('').forEach((l, i) => { texto(d, l, 212 + i * 11, 38, P.c1); for (let j = 0; j < 4; j++) R(d, '#c9bba9', 212 + i * 11, 50 + j * 9, 5, 5); });
        elipse(d, P.r1, 269, 70, 7, 7); elipse(d, P.p, 269, 70, 5, 5); R(d, P.r1, 266, 68, 3, 2); R(d, P.r1, 270, 68, 3, 2); R(d, P.r1, 266, 70, 7, 1); R(d, P.r1, 267, 71, 5, 1); R(d, P.r1, 268, 72, 3, 1); R(d, P.r1, 269, 73, 1, 1);
        R(d, P.k, 168, 138, 152, 12); R(d, P.c2, 168, 139, 152, 4); R(d, P.c3, 168, 139, 152, 1); R(d, P.c1, 168, 143, 152, 7);
        caixa(d, 226, 97, 46, 42, P.c3); caixa(d, 229, 100, 40, 36, '#26406b');                                                                                     // fotografia dele com a Isotta
        elipse(d, U, 241, 113, 6, 7); elipse(d, P.s, 242, 115, 4, 5); R(d, B, 239, 118, 7, 3); R(d, V, 235, 122, 13, 13); R(d, P.k, 241, 114); R(d, P.k, 244, 114);
        elipse(d, P.k, 257, 116, 7, 8); R(d, P.k, 250, 116, 14, 12); elipse(d, P.s, 256, 117, 4, 5); R(d, '#2a1420', 251, 109, 10, 4); R(d, P.k, 254, 116); R(d, P.k, 257, 116); R(d, P.r1, 254, 119, 3, 1); R(d, P.t2, 250, 124, 13, 11);
      });
      const b = entre(.3, 1.1, (q - .3) / .9); passado(c); tristan(c, 76, 19, { braco: b, mao: 'anel' });
      if (q > 1.3 && t % .9 < .3) { const x = 144, y = 19 + 82 - b * 18 - 24; R(c, P.br, x - 4, y, 9, 1); R(c, P.br, x, y - 4, 1, 9); }                             // o brilho da pedra
      faixa(c, 'r', q < .8 ? '' : q < 1.9 ? 'Saturday.' : 'Saturday. I am getting married on Saturday.');
    }],
    ['1.4 The message', 4.8, (c, q, t) => {
      por(c, 'sala', d => { d.drawImage(Cenarios.de('escuro'), 0, 0); brilho(d, P.e1, 170, 84, 120, 80); });
      c.save(); c.translate(0, Math.round(entre(136, 0, q / .35)));                                                                                                // a mão levanta o telemóvel
      R(c, P.k, 104, 14, 132, 136); R(c, P.n4, 106, 14, 128, 136); R(c, P.n0, 110, 14, 120, 136); R(c, P.n2, 110, 14, 120, 25); R(c, P.n4, 110, 39, 120, 1);
      elipse(c, P.k, 124, 27, 8, 8); elipse(c, P.t2, 124, 27, 7, 7); elipse(c, '#2a1420', 124, 26, 5, 6); elipse(c, P.s, 124, 28, 3, 4); texto(c, 'Isotta', 137, 19, P.br); texto(c, 'online', 137, 29, P.e1); texto(c, '11:47 PM', 170, 45, P.n5, 'centro');
      if (q > .7) balao(c, 114, 56, ['Still in the lab?']); if (q > 1.7) balao(c, 114, 74, ['Come home.', 'The cake is here.']);
      if (q < 1.7 || q > 2.3) for (let i = 0; i < 3; i++) R(c, (t * 5 | 0) % 3 === i ? P.br : P.n5, 150 + i * 5, q < 1.7 ? 78 : 108, 3, 3);                          // ela está a escrever
      caixa(c, 114, 128, 90, 14, P.n1, P.n4); if (t % .8 < .5) R(c, P.e1, 119, 131, 1, 8); elipse(c, P.t2, 217, 135, 7, 7); texto(c, '▸', 215, 132, P.br);
      poli(c, P.k, [[60, 151], [84, 108], [112, 96], [126, 106], [118, 118], [106, 151]]); poli(c, V, [[63, 151], [82, 120], [102, 134], [92, 151]]); poli(c, P.s, [[82, 120], [88, 109], [111, 98], [124, 106], [116, 117], [104, 134]]); poli(c, '#ffe0c4', [[114, 101], [121, 102], [123, 106], [117, 108]]);
      for (const [y, a] of [[56, 13], [74, 14], [92, 13], [109, 12]]) { caixa(c, 229, y, 15, a, P.s); R(c, P.d, 230, y + a - 3, 13, 2); }
      c.restore(); passado(c); faixa(c, 'r', q < 2.9 ? '' : 'Five minutes, amore.');
    }],
    ['1.5 Nobody touched the laser', 3.6, (c, q, t) => {
      if (q < 1.1) { frente(c, t, entre(0, 1, (q - .3) / .7)); vigia(c, 196, 39, entre(0, 1, q / .3)); tristan(c, 38, 19, { braco: 1.1, susto: q > .6 }); passado(c, 164); return faixa(c, '', ''); }       // o laser acende sozinho
      frente(c, t, 1); vigia(c, 196, 39, 1); c.drawImage(silhueta(figura({ braco: 1.2, susto: true }), P.e2), 38, 19); raio(c, 235, 93, TX + 11, 90, t); raio(c, TX + 11, 90, 84, 72, t + 1); elipse(c, P.br, TX + 11, 90, 9);
      for (let i = 0; i < 12; i++) { if (i === 3) continue; const a = i * .5236, r = 44 + ((q - 1.1) * 30 + i * 9) % 22; linha(c, i % 2 ? P.br : P.e1, 78 + Math.cos(a) * r, 78 + Math.sin(a) * r, 78 + Math.cos(a) * (r + 9), 78 + Math.sin(a) * (r + 9), 2); }
      passado(c, 164); faixa(c, '', q < 1.5 ? '' : 'Nobody touched the laser.');
    }],
    ['1.6 Then it was Saturday', 5.4, (c, q, t) => {
      por(c, 'vazio', d => { d.drawImage(Cenarios.de('laboratorio'), 0, 0); d.fillStyle = 'rgba(8,6,20,.74)'; d.fillRect(0, 0, 320, 180); poli(d, 'rgba(185,215,255,.10)', [[30, 28], [84, 28], [170, 150], [70, 150]]); brilho(d, P.e1, 160, 134, 66, 26); });
      const L = [[112, 40, 'Where are you?'], [126, 60, 'Tristan?'], [118, 80, 'Everybody is here.'], [136, 100, 'Please call me.']], n = Math.floor((q - .3) / .9), olha = t % 3.1 < .15 ? .2 : 1, treme = q > .3 && n < 4 && (q - .3) % .9 < .18 ? Math.round(Math.sin(t * 60)) : 0;
      c.save(); c.translate(treme, 0); poli(c, P.k, [[132, 142], [140, 128], [184, 128], [190, 142], [188, 146], [134, 146]]); poli(c, P.n4, [[134, 142], [141, 130], [183, 130], [188, 142]]); poli(c, P.e2, [[139, 141], [144, 132], [180, 132], [183, 141]]); R(c, P.k, 134, 143, 54, 2); c.restore();
      vigia(c, 234, 104, olha);                                                              // ficou ligada, a ver
      L.forEach(([x, y, m], i) => { if (i <= n) balao(c, x, y, [m]); }); for (let i = 0; i < 3; i++) R(c, P.e1, 150 + i * 9, 124 - (t * 9 + i * 4) % 10, 2, 2);
      passado(c); faixa(c, '', q < 3.2 ? '' : 'And then it was Saturday.');
    }],
    ['1.7 Ten', 6.4, (c, q, t) => {
      por(c, 'parede', d => {
        R(d, '#1a1c30', 0, 0, 320, 180); for (let j = 0; j < 14; j++) for (let i = 0; i < 18; i++) { const x = i * 20 + (j % 2) * 10 - 10, y = 8 + j * 12; for (const [a, b, u, e] of [[0, 0, 10, -5], [10, -5, 20, 0], [0, 0, 0, 7]]) linha(d, '#343a5c', x + a, y + b, x + u, y + e); R(d, '#6a7196', x - 1, y - 1, 3, 3); }   // parede do nanotubo
        brilho(d, P.a1, 220, 78, 100, 62);
      });
      const n = Math.floor((q - .3) / .2);                                                                                                                          // conta os riscos, um a um
      for (let i = 0; i < 10; i++) { const g = i / 5 | 0, k = i % 5, y = 34 + g * 56, cor = i <= n ? P.p : '#4c5174'; if (k < 4) { linha(c, P.k, 178 + k * 22, y + 1, 174 + k * 22, y + 43, 4); linha(c, cor, 176 + k * 22, y, 172 + k * 22, y + 42, 3); } else { linha(c, P.k, 162, y + 37, 256, y + 9, 4); linha(c, cor, 161, y + 35, 255, y + 7, 3); } }
      tristan(c, 62, 19, { braco: 1, susto: q > 2.2, alianca: true }); faixa(c, 'r', q < 2.2 ? '' : q < 3.6 ? 'Ten. Ten YEARS.' : 'Professor... that phone. I built it.');
    }]
  ];

  // ----- 2. "The author", à entrada do nível 3 -----
  const AUTOR = [
    ['2.1 It wakes up', 4, (c, q, t) => {
      por(c, 'nucleo1', d => { d.drawImage(Arte.abismo(3).f, 0, 0); brilho(d, P.m1, 160, 70, 150, 78); chaoNucleo(d); trama(d, P.m0, 90, 136, 140, 14); });
      olho(c, 160, 72, { abre: entre(0, 1, (q - .6) / .7), vira: q > 2.2 ? 0 : Math.round(Math.sin(q * 4)) });
      Arte.steve(c, { x: 148, y: 147, dir: 'cima' }, 0); Arte.amigo(c, { x: 172, y: 147, lado: -1 }, 0); faixa(c, 'i', q < 1.7 ? '' : 'Welcome back, author.');
    }],
    ['2.2 He taught it', 4.6, (c, q, t) => {
      const E = [[176, 50], [176, 71], [176, 92]], M = [[212, 46], [212, 62], [212, 80], [212, 96]], S = [[248, 60], [248, 84]];
      por(c, 'treino', d => {
        d.drawImage(Cenarios.de('escuro'), 0, 0); brilho(d, P.m1, 220, 74, 90, 66); monitor(d, 158, 32, 132, 78); R(d, P.k, 140, 124, 180, 26); R(d, P.c2, 140, 125, 180, 4); R(d, P.c3, 140, 125, 180, 1); R(d, P.c1, 140, 129, 180, 21); caixa(d, 184, 118, 76, 9, P.n3); for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) R(d, P.n5, 188 + i * 6, 120 + j * 3, 4, 2);
        for (const e of E) for (const m of M) linha(d, e === E[1] ? P.n3 : P.m0, ...e, ...m); for (const m of M) for (const s of S) linha(d, s === S[0] ? P.m1 : P.n3, ...m, ...s); texto(d, 'TRAIN', 257, 98, P.m2);
      });
      const k = (t * .8) % 1; for (const [i, e] of E.entries()) if (i !== 1) for (const m of M) if (k < .5) R(c, P.m2, entre(e[0], m[0], k * 2) - 1, entre(e[1], m[1], k * 2) - 1, 2, 2);      // o sinal só sai das entradas acesas
      if (k >= .5) for (const m of M) R(c, P.m2, entre(m[0], S[0][0], k * 2 - 1) - 1, entre(m[1], S[0][1], k * 2 - 1) - 1, 2, 2);
      E.forEach(([x, y], i) => { elipse(c, P.c3, x, y, 7); elipse(c, P.k, x, y, 6); elipse(c, i === 1 ? P.n2 : i ? P.e1 : P.r1, x, y, 4); if (i !== 1) R(c, P.br, x - 2, y - 3, 2, 2); });      // aceso, apagado, aceso: o emblema
      for (const [x, y] of M) { elipse(c, P.k, x, y, 5); elipse(c, P.m1, x, y, 3); } S.forEach(([x, y], i) => { elipse(c, P.k, x, y, 7); elipse(c, i ? P.n3 : P.m2, x, y, 5); });
      passado(c); tristan(c, 74, 19, { braco: entre(.1, .5, q / .6) }); faixa(c, 'r', q < .4 ? '' : q < 2.2 ? 'I taught it to think.' : 'I taught it to think. I taught it to predict me.');
    }],
    ['2.3 The bait', 4.6, (c, q, t) => {
      por(c, 'isco', d => {
        d.drawImage(Cenarios.de('escuro'), 0, 0); brilho(d, P.m1, 226, 76, 88, 70); monitor(d, 22, 48, 92, 44); texto(d, 'SHUTDOWN', 68, 58, P.r1, 'centro'); texto(d, 'TONIGHT', 68, 74, P.p, 'centro');
        R(d, P.k, 204, 118, 44, 32); R(d, P.c1, 206, 118, 40, 32); R(d, P.c2, 206, 118, 6, 32);                                                                    // o laser, de frente, a olhar para nós
        for (const [r, k] of [[56, P.k], [54, P.c1], [50, P.c3], [47, P.c2], [40, P.k], [38, P.c1], [34, P.c3], [31, P.k]]) elipse(d, k, 226, 78, r, r); for (let i = 0; i < 10; i++) { const a = i * .628; elipse(d, P.k, 226 + Math.cos(a) * 44, 78 + Math.sin(a) * 44, 3); R(d, P.c4, 225 + Math.cos(a) * 44, 77 + Math.sin(a) * 44, 2, 2); } linha(d, P.c4, 186, 52, 200, 36, 2);
        R(d, P.k, 0, 134, 176, 16); R(d, P.c2, 0, 135, 176, 4); R(d, P.c3, 0, 135, 176, 1); R(d, P.c1, 0, 139, 176, 11); brilho(d, P.e1, 142, 116, 34, 26);
      });
      const g = entre(.25, 1, (q - .8) / 2.4); for (const [r, k] of [[28, P.m0], [20, P.m1], [12, P.m2], [6, P.br]]) elipse(c, k, 226, 78, Math.max(1, r * g + Math.sin(t * 6) * .6));
      const toca = t % 1.1 < .7, x = toca ? Math.round(Math.sin(t * 50)) : 0; c.save(); c.translate(x, 0); telemovel(c, 131, 95, false); R(c, P.n0, 133, 97, 18, 36); elipse(c, P.t2, 142, 107, 6, 6); elipse(c, '#2a1420', 142, 106, 4, 5); elipse(c, P.s, 142, 108, 2, 3); R(c, P.v1, 135, 124, 5, 4); R(c, P.r1, 144, 124, 5, 4); c.restore();
      if (toca) for (const s of [-1, 1]) for (const r of [15, 19]) linha(c, P.e1, 142 + s * r, 104, 142 + s * r, 124); caixa(c, 124, 80, 41, 12, P.k, P.e1); texto(c, 'Isotta', 145, 83, P.e1, 'centro');
      passado(c); faixa(c, 'i', q < 1.5 ? '' : 'You always answer when it is her.');
    }],
    ['2.4 Together', 4.4, (c, q, t) => {
      por(c, 'nucleo2', d => { d.drawImage(Arte.abismo(3).f, 0, 0); brilho(d, P.m1, 252, 76, 90, 74); chaoNucleo(d); });
      olho(c, 252, 74, { passo: 5, abre: q > 3.6 && q < 3.8 ? .15 : 1, vira: -1 });                                                                                // a IA pestaneja
      tristan(c, 22, 19, { mao: 'baixo', alianca: true }); retrato(c, Math.round(entre(60, 86, q / .5)), 23, { braco: entre(0, .6, (q - 1.6) / .6) });
      faixa(c, 's', q < .7 ? '' : q < 2.1 ? 'Allora. It can predict you.' : 'Allora. It can predict you. It has never met ME.');
    }]
  ];

  // Transforma uma lista de planos numa cena. Cada fala espera por Enter (`Falas`, em cutscene.js), Esc salta tudo.
  // sons: plano → [[instante, efeito], ...]. musicas: a música de cada plano (null é silêncio), ou uma função de q que a diz.
  // forcas: quanto pesa a música em cada plano, de 0 (calmo) a 1 (intenso); sem valor, decide a música.
  function filme(planos, sons, musicas, depois, forcas = []) {
    let n = 0, q = 0;
    return {
      get musica() { const m = musicas[n]; return typeof m === 'function' ? m(q) : m; }, get forca() { return forcas[n]; },
      iniciar() { n = 0; q = 0; Falas.comeca(); },
      atualizar(dt) {
        if (Motor.premiu('Escape')) { window.Som?.corta(); Falas.acaba(); return depois(); }
        q = Falas.passo(dt, q, planos[n][1], sons[n]);
        if (q === null) { q = 0; if (++n >= planos.length) { n = planos.length - 1; Falas.acaba(); depois(); } }
      },
      desenhar(c, t) { planos[n][2](c, q, t); },
      get plano() { return n; }, duracao: planos.reduce((s, p) => s + p[1], 0)
    };
  }
  const historia = { lembra: false, sabeTudo: false, jukebox: false };                                       // o que o Tristan já recordou; o lobby lê isto
  const vezes = (a, passo, k, e) => Array.from({ length: k }, (_, i) => [a + i * passo, e]);
  let visita = false;                                                                                        // aberta no título, só para ver: no fim volta-se lá e a história do jogo não avança
  const acaba = segue => () => { if (visita) { visita = false; return Motor.mudar(Titulo); } segue(); };
  const memoria = filme(MEMORIA, { 0: [[.7, 'feixe'], [1.2, 'cristal']], 1: [[.1, 'teclas'], [1.4, 'teclas'], [3.6, 'mensagem']], 2: [[1.3, 'cristal']], 3: [[.7, 'mensagem'], [1.7, 'mensagem']], 4: [[.3, 'cargaCurta'], [1.1, 'disparo']], 5: vezes(.3, .9, 4, 'vibra'), 6: vezes(.3, .2, 10, 'risco') },
    ['pensar', 'jukebox', 'jukebox', 'jukebox', null, null, 'pensar'], acaba(() => { historia.lembra = true; Motor.mudar(Atrio); }));
  const autor = filme(AUTOR, { 0: [[.6, 'acorda']], 1: [[.2, 'teclas']], 2: vezes(.1, 1.1, 4, 'vibra') }, [null, 'pensar', 'pensar', 'grandioso'], acaba(() => { historia.lembra = historia.sabeTudo = true; Motor.mudar(Motor.niveis.find(n => n.id === 3)); }));
  // Teclas 4 a 7, no título e no lobby: ver as cutscenes, a casa e o final sem jogar até lá.
  function atalho() { const f = Motor.premiu('Digit4') ? memoria : Motor.premiu('Digit5') ? autor : Motor.premiu('Digit6') ? Casa : Motor.premiu('Digit7') ? Final.filme : null; if (f) { visita = Motor.cena === Titulo && (f === memoria || f === autor); Motor.mudar(f); } return !!f; }
  Motor.aoConcluir[2] = novo => novo && memoria;                                                       // a primeira vez que se ganha o nível 2
  return { MEMORIA, AUTOR, pecas: { tristan, figura, olho, balao, monitor, entre, filme }, memoria, autor, atalho, historia, cristal };
})();
