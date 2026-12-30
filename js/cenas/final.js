// FINAL — passa depois de Motor.concluir(3). Guião: memoria/HISTORIA.md. Planos lado a lado: testes/keyframes_final.html
// Saem do chip, a Isotta esperou, e chega finalmente sábado. Cada plano é [título, duração em segundos, desenhar(c, q, t)].
window.Final = (() => {
  const { P, R, caixa, linha, elipse, poli, trama, tela, boneco, comContorno, texto, roda, acaso } = Pixel, { brilho } = Cenarios;
  const { faixa, retrato } = Cutscene.pecas, { tristan, olho, balao, entre } = Tristan.pecas;
  const CAB = '#2a1420', CABL = '#5a3218', BR = P.br;
  const feitos = {}, por = (c, nome, fazer) => { if (!feitos[nome]) { const [f, d] = tela(320, 180); fazer(d); feitos[nome] = f; } c.drawImage(feitos[nome], 0, 0); };

  // A Isotta em grande plano. Desenha-se virada para a direita; `isotta` vira-a para a esquerda.
  function grande(c, { noiva = false, ri = true, mao = 'nada' } = {}) {
    const V = noiva ? P.w : P.t2, Z = noiva ? P.g : P.t1;
    poli(c, CAB, [[24, 24], [18, 44], [16, 76], [24, 86], [34, 78], [34, 40]]); linha(c, CABL, 22, 40, 20, 72);                                                 // cabelo comprido atrás
    if (noiva) { poli(c, 'rgba(251,246,234,.55)', [[26, 14], [14, 40], [6, 131], [26, 131], [30, 50]]); linha(c, P.g, 14, 44, 8, 128); }                          // véu
    poli(c, Z, noiva ? [[24, 62], [28, 56], [45, 56], [49, 64], [47, 86], [62, 131], [10, 131], [26, 88]] : [[21, 64], [28, 55], [45, 55], [50, 63], [50, 131], [20, 131]]); poli(c, V, noiva ? [[29, 60], [45, 57], [49, 64], [47, 86], [62, 131], [24, 131], [31, 88]] : [[29, 57], [45, 55], [50, 63], [50, 131], [29, 131]]);
    if (noiva) { R(c, P.c4, 28, 86, 20, 2); for (let i = 0; i < 9; i++) R(c, P.g, 24 + i * 4, 100 + (i % 3) * 8, 1, 6); } else { linha(c, Z, 42, 60, 42, 130); for (const y of [72, 86, 100]) R(c, P.c4, 44, y, 2, 2); poli(c, P.r1, [[30, 54], [46, 53], [47, 59], [33, 61]]); poli(c, P.r0, [[40, 60], [46, 59], [45, 76], [41, 76]]); }                      // cachecol vermelho
    poli(c, P.d, [[34, 45], [43, 45], [43, 56], [38, 59], [34, 55]]); poli(c, P.s, [[37, 46], [43, 46], [43, 55], [39, 58]]); if (!noiva) poli(c, P.r1, [[31, 53], [46, 52], [47, 58], [33, 60]]);
    elipse(c, P.s, 38, 33, 13, 15); R(c, P.s, 50, 35, 2, 2); R(c, P.d, 49, 37, 2, 1); R(c, '#f0a07c', 34, 39, 5, 3); R(c, '#f0a07c', 48, 39, 2, 3);
    R(c, BR, 37, 30, 6, 6); R(c, BR, 45, 30, 5, 6); R(c, '#2e9e6b', 39, 31, 4, 5); R(c, '#2e9e6b', 47, 31, 3, 5); R(c, P.k, 40, 32, 2, 3); R(c, P.k, 48, 32, 1, 3); R(c, BR, 40, 31); R(c, P.k, 36, 29, 7, 1); R(c, P.k, 45, 29, 6, 1); R(c, P.k, 35, 30); linha(c, CAB, 37, 26, 42, 25); linha(c, CAB, 46, 25, 50, 26);
    ri ? (linha(c, P.r0, 40, 42, 43, 44), R(c, P.r0, 43, 44, 4, 1), linha(c, P.r0, 47, 44, 49, 42)) : R(c, P.r0, 42, 43, 5, 1);
    poli(c, CAB, [[25, 40], [22, 24], [28, 14], [40, 11], [50, 15], [53, 25], [50, 26], [44, 19], [36, 20], [31, 28], [30, 42]]); linha(c, CABL, 28, 20, 38, 14, 2); linha(c, P.n5, 27, 26, 31, 19);                      // uma madeixa branca: passaram dez anos
    if (noiva) for (let i = 0; i < 5; i++) { elipse(c, i % 2 ? P.m2 : P.a1, 29 + i * 5, 15 - (i > 0 && i < 4 ? 2 : 0), 2); }
    const mx = 58, my = 80; poli(c, Z, [[24, 62], [32, 59], [42, my + 4], [36, my + 9]]); poli(c, noiva ? P.s : V, [[36, my + 1], [42, my - 2], [mx - 3, my], [mx - 3, my + 6], [38, my + 8]]);
    poli(c, P.s, [[mx - 4, my], [mx + 4, my - 3], [mx + 8, my - 1], [mx + 6, my + 5], [mx - 4, my + 6]]); R(c, P.d, mx - 3, my + 4, 8, 2);
    if (mao === 'ramo') { for (const [x, y, k] of [[66, 66, P.m2], [72, 70, P.a1], [61, 70, P.p], [67, 73, P.r1], [73, 76, P.m2], [62, 77, P.a1]]) { elipse(c, P.k, x, y, 5); elipse(c, k, x, y, 4); R(c, BR, x - 1, y - 2, 2, 1); } linha(c, P.v0, 66, 80, 63, 92, 3); }
  }
  const isotta = (c, x, y, o) => { const [f, d] = tela(124, 136); comContorno(d, 2, 2, 120, 132, q => grande(q, o)); c.save(); c.translate(x + 122, y - 2); c.scale(-1, 1); c.drawImage(f, 0, 0); c.restore(); };
  // Em pequeno, para os planos gerais: 11×21 pixels, como as outras personagens.
  const CORES = { k: P.k, c: CAB, l: CABL, s: P.s, d: P.d, t: P.t2, T: P.t1, w: P.w, g: P.g, r: P.r1, m: CABL, y: P.a1, n: P.n3, N: P.n1, q: '#e9e4d8', H: '#cf9f68', h: '#a87848', u: '#b98455' };
  const CARA = ['...kkkkk...', '..kclllck..', '.kccccccck.', '.kccssscck.', '.kcssssssk.', '.kcskssksk.', '.kcskssksk.', '.kccssssck.', '.kcckddkck.'];
  const PEQ = { dia: [...CARA, '.kckrrrkck.', '..krrrrrk..', '.kttrtttTk.', '.ktkttttkT.', '.ktkttttkT.', '.kskttttks.', '..kttttTk..', '..kttttTk..', '..kttkkTk..', '..kmmkmmk..', '...kk.kk...'], noiva: [...CARA, '.wckwwwkcw.', '.wkwwwwwkw.', 'wkwwwwwwgkw', 'wkskwwwgksk', 'w.kkyyyykk.', 'w..kwwwgk..', 'w.kwwwwggk.', '.kwwwwwwggk', '.kwwwwwwwgk', 'kwwwwwwwwgk', 'kkkkkkkkkkk'],
    noivo: ['...kkkkkk..', '..khHHhhhk.', '.khHhhhhhlk', '.khhshhssck', '.klssssssk.', '.ksskssksk.', '.ksskssksk.', '.kussssssuk', '.kuuuuuuuk.', '..kkuuuukk.', '..kyqqqyk..', '.knnkqqknNk', '.knnnrqnnNk', '.knknnnnkNk', '.knknnnnkNk', '.ksknnnnksk', '..knnnnnNk.', '..knnkknNk.', '..knnkknNk.', '..knnkknNk.', '..kkkkkkkk.'] };
  const img = {}, boneca = (c, nome, x, y, volta) => { const f = img[nome] = img[nome] || boneco(PEQ[nome], CORES); Arte.sombra(c, x, y, 5); Arte.por(c, f, x, y + 1, volta); };

  function amanhecer(c, base) { [['#2b1c50', 0], ['#4a2560', 38], ['#8a3a68', 62], ['#c9605c', 82], ['#ee9a5a', 98], ['#ffcf8a', 112]].forEach(([k, y], i, a) => { R(c, k, 0, y, 320, base - y); if (i) trama(c, a[i - 1][0], 0, y, 320, 5); }); }
  // Praça do casamento: o Duomo ao fundo, um arco de latão com flores e os convidados de costas.
  function praca(c) {
    amanhecer(c, 134); elipse(c, '#fff0a6', 160, 104, 26); elipse(c, '#fff6d0', 160, 104, 21);
    const D = '#a8586a', E = '#c57a70'; poli(c, D, [[70, 134], [70, 96], [160, 52], [250, 96], [250, 134]]); poli(c, E, [[78, 134], [78, 98], [160, 58], [242, 98], [242, 134]]);          // Duomo
    for (let i = 0; i < 11; i++) { const x = 70 + i * 18, y = 96 - (5 - Math.abs(i - 5)) * 9; R(c, D, x - 2, y - 14, 5, 148 - y); poli(c, D, [[x - 3, y - 14], [x, y - 34 - (i === 5 ? 10 : 0)], [x + 1, y - 34 - (i === 5 ? 10 : 0)], [x + 4, y - 14]]); } R(c, P.c4, 160, 6, 1, 4);
    for (const x of [97, 128, 192, 223]) { elipse(c, D, x, 116, 5, 8); R(c, D, x - 5, 116, 10, 18); }
    R(c, '#6a3a52', 0, 134, 320, 18); trama(c, '#8a4a58', 0, 134, 320, 6); poli(c, P.r0, [[146, 134], [174, 134], [196, 151], [124, 151]]); linha(c, P.c3, 146, 134, 124, 151); linha(c, P.c3, 174, 134, 196, 151);         // passadeira
  }
  function arco(c, t) {                                                                       // latão, flores e uma roda dentada, porque o padrinho é o Stivardo
    for (let a = 0; a <= 40; a++) { const g = Math.PI * (1 + a / 40), x = 160 + Math.cos(g) * 44, y = 96 + Math.sin(g) * 52; R(c, P.k, x - 3, y - 3, 7, 7); } for (const x of [116, 204]) R(c, P.k, x - 3, 94, 7, 46);
    for (let a = 0; a <= 40; a++) { const g = Math.PI * (1 + a / 40), x = 160 + Math.cos(g) * 44, y = 96 + Math.sin(g) * 52; R(c, P.c3, x - 2, y - 2, 5, 5); R(c, P.c4, x - 2, y - 2, 2, 2); } for (const x of [116, 204]) { R(c, P.c3, x - 2, 94, 5, 45); R(c, P.c4, x - 2, 94, 1, 45); }
    for (let a = 0; a < 17; a++) { const g = Math.PI * (1 + a / 16), x = 160 + Math.cos(g) * 46, y = 96 + Math.sin(g) * 54, k = [P.m2, BR, P.a1, P.m1][a % 4]; elipse(c, P.v0, x + 3, y + 2, 4, 3); elipse(c, P.k, x, y, 4); elipse(c, k, x, y, 3); R(c, P.c2, x - 1, y - 1, 2, 2); } roda(c, 160, 44, 11, 10, t * .3);
  }
  function confetes(c, t, n = 40) { for (let i = 0; i < n; i++) { const x = (i * 73 + Math.sin(t + i) * 9) % 320, y = 14 + (i * 47 + t * (14 + i % 9)) % 134; R(c, [P.m2, P.a1, BR, P.e1, P.v1][i % 5], x, y, 2, i % 2 ? 1 : 2); } }

  function manha(d) { d.drawImage(Cenarios.de('laboratorio'), 0, 0); caixa(d, 236, 108, 16, 19, P.c1); R(d, P.c3, 237, 109, 14, 1); R(d, P.p, 239, 113, 10, 5); R(d, '#ee9a5a', 30, 28, 54, 38); trama(d, '#ffcf8a', 30, 44, 54, 22); elipse(d, '#fff0a6', 60, 58, 8); for (const [x, h] of [[33, 10], [38, 17], [43, 25], [48, 34], [53, 26], [60, 18], [66, 11], [72, 16], [78, 9]]) poli(d, '#8a3a68', [[x - 3, 79], [x, 79 - h], [x + 1, 79 - h], [x + 4, 79]]); R(d, '#8a3a68', 32, 66, 50, 13); R(d, P.c1, 56, 27, 2, 52); R(d, P.c1, 29, 52, 56, 2); d.fillStyle = 'rgba(255,190,110,.14)'; d.fillRect(0, 14, 320, 136); poli(d, 'rgba(255,220,140,.22)', [[30, 28], [84, 28], [196, 150], [92, 150]]); }                                                         // o laboratório com o sol a nascer na janela
  const zoom = (c, nome, k, x, y) => { const l = 320 / k, a = 180 / k; c.drawImage(Cenarios.de(nome), Math.max(0, Math.min(320 - l, x - l / 2)), Math.max(0, Math.min(180 - a, y - a / 2)), l, a, 0, 0, 320, 180); };
  const boneco2 = (c, f, x, y, esc, volta = 0) => { const l = Math.max(1, Math.round(f.width * esc)), a = Math.max(1, Math.round(f.height * esc)); c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(Math.round(volta) * Math.PI / 2); c.drawImage(f, -l >> 1, -a >> 1, l, a); c.restore(); };
  const luz = (c, x, y, r, k, acesa) => { elipse(c, P.c3, x, y, r + 4); elipse(c, P.k, x, y, r + 2); elipse(c, acesa ? k : P.n2, x, y, r); if (acesa) R(c, BR, x - r / 2, y - r * .7, r * .4, r * .35); };

  // A música espera pelas falas: `fechoEspera` repete-se até a Isotta falar, `fechoFesta` até ao último plano, e `fechoFim` acaba com a luz do meio (q = 10,2 s).
  const PLANOS = [
    ['1. A chave: aceso, apagado, aceso', 5.2, (c, q, t) => {
      por(c, 'nucleo', d => { d.drawImage(Arte.abismo(3).f, 0, 0); brilho(d, P.e1, 160, 76, 150, 70); R(d, P.k, 0, 134, 320, 17); R(d, '#3d2442', 0, 135, 320, 15); R(d, P.c3, 0, 135, 320, 1); });
      olho(c, 160, 74, { abre: entre(1, .45, (q - .2) / .8) }); if (q > 1) luz(c, 124, 74, 9, P.r1, true); if (q > 1) luz(c, 160, 74, 9, P.v1, false); if (q > 1.4) luz(c, 196, 74, 9, P.e1, true);
      Arte.steve(c, { x: 146, y: 147, dir: 'cima' }, 0); Arte.amigo(c, { x: 174, y: 147, lado: -1 }, 0); faixa(c, 'i', q < 1 ? '' : q < 1.9 ? 'One. Zero. One.' : 'One. Zero. One. You remembered, author. Go home.');
    }],
    ['2. A subida', 4, (c, q, t) => {
      zoom(c, 'cobre', entre(2.4, 1, q / 3), 160, entre(150, 60, q / 3)); por(c, 'topo', d => brilho(d, P.a1, 160, 24, 60, 40)); for (let i = 0; i < 18; i++) { const x = 122 + (i * 37) % 78, y = 14 + (i * 29 + t * 190) % 130; linha(c, i % 3 ? P.e0 : P.e2, x, y, x, y + 10); }
      boneco2(c, Arte.imagem('steve-cima-1'), 146 + Math.sin(t * 5) * 4, entre(128, 44, q / 3.6), 1); boneco2(c, Arte.imagem('amigo-frente-0'), 174 + Math.cos(t * 4) * 4, entre(146, 66, q / 3.6), 1, t * 4);
      texto(c, q < .9 ? '100 nm' : q < 1.8 ? '1 µm' : q < 2.7 ? '1 mm' : '1 cm', 160, 20, P.e1, 'centro', 2, P.k); if (q > 3.5) { const r = (q - 3.5) * 460; elipse(c, P.e2, 160, 40, r); } faixa(c, 's', q < .5 || q > 3.5 ? '' : 'Mammaaaa... at least this time we go UP!');
    }],
    ['3. O laboratório, de manhã', 5, (c, q, t) => {
      por(c, 'manha', manha); poli(c, P.k, [[158, 146], [161, 141], [177, 141], [180, 146]]); if (q < 3.9 || t % .3 < .15) R(c, P.e1, 163, 143, 12, 2);                                               // o telemóvel, no chão
      const k = entre(.05, 1, (q - .2) / .7), salto = Math.sin(Math.min(1, k) * Math.PI) * 34; if (q < .5) elipse(c, P.e2, 169, 138, 4 + (.5 - q) * 60, 3 + (.5 - q) * 40);
      if (k < 1) { boneco2(c, Arte.imagem('steve-baixo-1'), entre(169, 136, k), 138 - salto, k, q * 9); boneco2(c, Arte.imagem('amigo-frente-0'), entre(169, 206, k), 136 - salto, k, -q * 9); }
      else { Arte.steve(c, { x: 136, y: 148, dir: q < 2.6 ? 'baixo' : 'lado', lado: 1 }, 0); Arte.amigo(c, { x: 206, y: 148, lado: -1 }, t); Arte.vapor(c, 150, 128, t); Arte.vapor(c, 196, 128, t + 1); }
      elipse(c, '#3a1a0c', 226, 147, 9, 2); faixa(c, 's', q < 1.2 ? '' : q < 2.6 ? 'Ecco! Full size!' : 'Ecco! Full size! ...And my espresso is cold.');
    }],
    ['4. A última mensagem', 4.6, (c, q, t) => {
      por(c, 'sala', d => { manha(d); d.fillStyle = 'rgba(30,12,30,.6)'; d.fillRect(0, 0, 320, 180); brilho(d, P.a1, 170, 84, 130, 84); });
      c.save(); c.translate(0, Math.round(entre(136, 0, q / .35)));
      R(c, P.k, 104, 14, 132, 136); R(c, P.n4, 106, 14, 128, 136); R(c, P.n0, 110, 14, 120, 136); R(c, P.n2, 110, 14, 120, 25); R(c, P.n4, 110, 39, 120, 1);
      elipse(c, P.k, 124, 27, 8, 8); elipse(c, P.t2, 124, 27, 7, 7); elipse(c, CAB, 124, 26, 5, 6); elipse(c, P.s, 124, 28, 3, 4); texto(c, 'Isotta', 137, 19, BR); texto(c, Math.round(entre(1, 521, (q - .3) / 1.3)) + ' messages', 137, 29, P.a1); texto(c, 'TODAY', 170, 45, P.n5, 'centro');
      if (q > .6) balao(c, 114, 56, ['It is Saturday.']); if (q > 1.3) balao(c, 114, 74, ['I am on the', 'steps. As always.']); if (q > 2) balao(c, 114, 102, ['I kept the cake.']); caixa(c, 114, 128, 90, 14, P.n1, P.n4); elipse(c, P.t2, 217, 135, 7, 7); texto(c, '▸', 215, 132, BR);
      poli(c, P.k, [[60, 151], [84, 122], [104, 112], [118, 120], [110, 132], [104, 151]]); poli(c, '#7a3148', [[63, 151], [80, 130], [100, 142], [94, 151]]); poli(c, P.s, [[80, 130], [88, 121], [104, 114], [116, 120], [108, 131], [101, 143]]); for (const [y, a] of [[56, 13], [74, 14], [92, 13], [109, 12]]) { caixa(c, 229, y, 15, a, P.s); R(c, P.d, 230, y + a - 3, 13, 2); }
      c.restore(); faixa(c, 'r', q < 2 ? '' : q < 3.2 ? 'Every Saturday. For ten years.' : 'Every Saturday. For ten years. She never stopped.');
    }],
    ['5. O reencontro', 6.6, (c, q, t) => {
      por(c, 'escadas', d => {
        const [f, g] = tela(320, 180); g.drawImage(Cenarios.de('polimi'), 0, 0); for (const [x, l] of [[240, 20], [265, 34]]) { R(g, '#0b0a20', x, 14, l, 26); R(g, '#14122f', x, 40, l, 10); }                                 // a lua já se pôs
        d.drawImage(f, 0, 0); const [m, e] = tela(320, 180); amanhecer(e, 150); d.globalCompositeOperation = 'screen'; d.globalAlpha = .7; d.drawImage(m, 0, 0); d.globalCompositeOperation = 'multiply'; d.globalAlpha = .75; d.drawImage(m, 0, 0); d.globalCompositeOperation = 'source-over'; d.globalAlpha = 1; brilho(d, P.a1, 160, 100, 90, 56);
      });
      const k = entre(0, 1, q / 1.6), passo = k < 1 ? Math.abs(Math.round(Math.sin(t * 9))) : 0; tristan(c, Math.round(entre(-10, 58, k)), 19 + passo, { braco: entre(0, .3, (q - 1.8) / .8), susto: q < 1.4, alianca: true }); isotta(c, Math.round(entre(196, 142, k)), 19 + passo, { ri: q > 3.5 });
      q < 3.5 ? faixa(c, 'r', q < 1.8 ? '' : 'Isotta... I can explain.') : faixa(c, 'n', 'Isotta: "Five minutes, you said."');
    }],
    ['6. Sábado, finalmente', 6.5, (c, q, t) => {
      por(c, 'praca', praca); arco(c, t); const d = q > 2.4 ? 5 : 11; boneca(c, 'noivo', 160 - d - entre(20, 0, q / 1.6), 145); boneca(c, 'noiva', 160 + d + entre(20, 0, q / 1.6), 145, true); Arte.steve(c, { x: 192, y: 144 - (q > 2.4 ? Math.abs(Math.round(Math.sin(t * 9) * 3)) : 0), dir: 'lado', lado: -1 }, 0);
      if (q > 2.4) for (let i = 0; i < 3; i++) { const y = 116 - (t * 14 + i * 9) % 26; R(c, P.r1, 153 + i * 6, y, 2, 2); R(c, P.r1, 156 + i * 6, y, 2, 2); R(c, P.r1, 154 + i * 6, y + 2, 3, 1); }                          // corações
      for (let i = 0; i < 12; i++) { const x = i < 6 ? 14 + i * 18 : 214 + (i - 6) * 18, k = [CAB, '#8a4638', P.n4, '#c9bba9'][i % 4], y = q > 2.4 ? -Math.abs(Math.round(Math.sin(t * 8 + i) * 2)) : 0; elipse(c, P.k, x, 141 + y, 6, 7); elipse(c, k, x, 141 + y, 5, 6); R(c, P.k, x - 8, 146 + y, 16, 6 - y); R(c, [P.n3, P.t1, P.m0, P.c1][i % 4], x - 7, 147 + y, 14, 5 - y); }                 // convidados
      if (q > 2.2) confetes(c, t, 44); faixa(c, '', q < .8 ? '' : 'And then, finally, it was Saturday.');
    }],
    ['7. As alianças', 6.7, (c, q, t) => {
      por(c, 'ceu', d => { amanhecer(d, 180); elipse(d, '#fff0a6', 160, 96, 54); elipse(d, '#fff6d0', 160, 96, 46); brilho(d, BR, 160, 90, 130, 80); });
      retrato(c, 108, 30 + (q > 2 ? Math.round(Math.sin(t * 14) * .6) : 0), { braco: .2 }); if (q > 1.4) for (const [x, f] of [[149, 0], [158, .5]]) R(c, P.e2, x, 69 + ((t * .9 + f) % 1) * 22, 2, 4);
      const b = entre(-.2, .15, (q - .3) / 1); tristan(c, Math.round(entre(20, 34, q / 1)), 19, { braco: b, mao: 'anel', fato: true }); isotta(c, 166, 19, { noiva: true, mao: 'ramo' }); if (q > 1.4 && t % .9 < .3) { R(c, BR, 98, 74, 9, 1); R(c, BR, 102, 70, 1, 9); }
      confetes(c, t, 26); faixa(c, 's', q < 2 ? '' : q < 3.6 ? 'I am not crying. It is the laser.' : 'I am not crying. It is the laser. Auguri!');
    }],
    ['8. A luz do meio', 14.4, (c, q, t) => {
      const acende = q > 10.2; por(c, 'gaveta', d => { d.drawImage(Cenarios.de('escuro'), 0, 0); d.fillStyle = 'rgba(8,6,20,.45)'; d.fillRect(0, 0, 320, 180); R(d, P.k, 0, 126, 320, 24); R(d, P.c2, 0, 127, 320, 4); R(d, P.c3, 0, 127, 320, 1); R(d, P.c1, 0, 131, 320, 19); });
      if (acende) por(c, 'verde', d => brilho(d, P.v1, 160, 80, 100, 66));
      R(c, P.k, 104, 34, 112, 88); caixa(c, 105, 35, 110, 86, P.n4); R(c, P.n0, 110, 40, 100, 76); for (const [y, l] of [[48, 60], [108, 72]]) { R(c, P.t1, 116, y, l, 1); R(c, P.t2, 116 + l, y - 1, 3, 3); } [P.r1, P.v1, P.e1].forEach((k, i) => luz(c, 130 + i * 30, 78, 8, k, i !== 1 || acende));
      poli(c, P.w, [[232, 126], [236, 108], [262, 108], [266, 126]]); R(c, P.g, 236, 118, 26, 1); texto(c, '10', 249, 98, P.a1, 'centro'); R(c, P.r1, 248, 106, 3, 3);                                    // a fatia de bolo que ela guardou
      if (q > .4) texto(c, 'THE END', 160, 18, P.c4, 'centro', 2, P.c0);
      q > 10.9 ? faixa(c, 'i', 'Congratulations, author.') : faixa(c, '', q < .8 ? '' : q < 3.8 ? 'NANOCHIP' : q < 6.8 ? 'Nanotechnologies and Nanoelectronics, IST, 2026/27' : q < 9.8 ? 'Music: old consoles, and love for Manfredo Fest' : '', true);
    }]
  ];

  // A IA e a chave em silêncio; a subida com a música grande; daí ao fim, a canção deles.
  const vezes = (a, passo, k, e) => Array.from({ length: k }, (_, i) => [a + i * passo, e]);
  const filme = Tristan.pecas.filme(PLANOS, { 0: [[1, 'certo'], [1.4, 'cristal']], 1: [[.05, 'encolhe'], [3.5, 'entra']], 2: [[.1, 'estoura'], [.9, 'pousa'], ...vezes(3.9, .5, 2, 'vibra')], 3: [[.6, 'mensagem'], [1.3, 'mensagem'], [2, 'mensagem']], 5: [[2.4, 'cristal']], 7: [[10.2, 'cristal']] },
    [null, 'grandioso', null, 'fechoEspera', q => q < 3.5 ? 'fechoEspera' : 'fechoFesta', 'fechoFesta', 'fechoFesta', 'fechoFim'], () => {
      Motor.feitos.clear(); Object.assign(Tristan.historia, { lembra: false, sabeTudo: false, jukebox: false }); Atrio.limpa(); Motor.mudar(Titulo);                // o próximo jogador começa do zero
    }, [undefined, 1, undefined, .3, .4, .75, .6, .7]);
  Motor.aoConcluir[3] = () => filme;
  return { PLANOS, filme };
})();
