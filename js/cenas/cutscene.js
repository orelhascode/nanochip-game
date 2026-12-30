// CUTSCENE — Politécnico de Milão, noite. O Professor Stivardo aponta o laser de alta potência a um telemóvel impossível;
// o café cai no painel, o laser vai ao máximo e o chip dobra o feixe para cima dele. Encolhe e cai lá para dentro.
// Cada fala espera por Enter (ver `Falas`), Esc salta tudo. Fundos: cenarios.js. Guião: memoria/HISTORIA.md
window.Cutscene = (() => {
  const { P, R, caixa, linha, elipse, poli, trama, tela, comContorno, silhueta, texto, partir, roda } = Pixel;
  let plano, q;
  const entre = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));

  // O Stivardo em grande plano, virado para a direita. Jovem, baixo, louro, camisa branca e calça bege.
  function grande(c, { braco = 0, susto = false, t = 0, mao = 'nada' }) {
    poli(c, P.B, [[33, 92], [47, 92], [46, 121], [37, 121]]); poli(c, P.b, [[24, 90], [40, 90], [37, 122], [26, 122]]); linha(c, P.B, 32, 96, 32, 120);   // calça
    poli(c, '#5a3218', [[25, 121], [38, 121], [42, 127], [25, 127]]); poli(c, '#7d4a26', [[38, 121], [47, 121], [51, 127], [38, 127]]);        // sapatos
    poli(c, P.w, [[22, 58], [28, 52], [43, 52], [48, 60], [47, 90], [23, 90]]); poli(c, P.g, [[22, 58], [27, 54], [29, 90], [23, 90]]);                    // camisa
    poli(c, P.g, [[40, 74], [47, 70], [47, 78]]); linha(c, P.g, 40, 60, 40, 88); for (const y of [66, 74, 82]) R(c, P.B, 41, y, 1, 1);
    R(c, '#5a3218', 23, 88, 25, 4); R(c, P.c4, 38, 88, 4, 4); R(c, P.c1, 39, 89, 2, 2);
    poli(c, P.d, [[32, 46], [42, 46], [42, 54], [38, 59], [33, 54]]); poli(c, P.s, [[36, 48], [42, 48], [42, 54], [38, 58]]);                                // pescoço
    poli(c, P.br, [[29, 51], [34, 51], [38, 60], [31, 58]]); poli(c, P.br, [[42, 51], [46, 53], [44, 60], [38, 60]]);                                         // colarinho aberto
    elipse(c, P.s, 38, 34, 15, 16); poli(c, P.d, [[24, 38], [28, 43], [35, 50], [29, 47], [24, 42]]); R(c, P.s, 53, 36, 2, 2); R(c, P.d, 52, 38, 2, 1); R(c, '#f0a07c', 34, 39, 5, 3); R(c, '#f0a07c', 50, 40, 2, 2);        // cara
    elipse(c, P.s, 26, 36, 3, 4); R(c, P.d, 25, 35, 2, 3);
    if (susto) { elipse(c, P.br, 41, 32, 4, 5); elipse(c, P.br, 50, 32, 3, 5); R(c, P.k, 42, 31, 2, 3); R(c, P.k, 50, 31, 2, 3); R(c, P.y, 38, 23, 6, 2); R(c, P.y, 47, 23, 5, 2); elipse(c, P.k, 46, 44, 3, 4); R(c, P.r0, 45, 45, 3, 2); }
    else { R(c, P.br, 38, 30, 6, 7); R(c, P.br, 47, 30, 5, 7); R(c, '#2b8fc4', 40, 31, 4, 6); R(c, '#2b8fc4', 49, 31, 3, 6); R(c, P.k, 41, 32, 2, 4); R(c, P.k, 50, 32, 1, 4); R(c, P.br, 41, 32); R(c, P.k, 38, 29, 6, 1); R(c, P.k, 47, 29, 5, 1); linha(c, P.y, 37, 26, 43, 24, 2); linha(c, P.y, 48, 24, 53, 25, 2); linha(c, '#8a4638', 40, 43, 43, 45); R(c, '#8a4638', 43, 45, 4, 1); linha(c, '#8a4638', 47, 45, 50, 42); }
    // cabelo: poupa ondulada
    poli(c, P.y, [[21, 38], [20, 22], [26, 12], [38, 8], [52, 10], [57, 18], [54, 24], [46, 20], [36, 24], [30, 24], [28, 32], [24, 32], [24, 40]]);
    poli(c, P.Y, [[22, 30], [22, 20], [28, 11], [40, 6], [53, 8], [58, 15], [54, 21], [45, 17], [34, 22], [29, 21], [26, 29]]);
    linha(c, P.h, 27, 17, 36, 10, 2); linha(c, P.h, 40, 9, 50, 11, 2); linha(c, P.y, 33, 20, 44, 14); linha(c, P.y, 25, 26, 28, 19);
    // os óculos de laser que ele não encontra: na testa
    linha(c, P.k, 22, 27, 38, 21, 3); linha(c, P.c1, 22, 27, 38, 21); for (const [x, y] of [[41, 20], [51, 20]]) { elipse(c, P.k, x, y, 6, 5); elipse(c, P.c3, x, y, 5, 4); elipse(c, '#2e9e6b', x, y, 3, 3); R(c, P.e2, x - 2, y - 2, 2, 1); }
    // braço
    const mx = 52 + (susto ? Math.sin(t * 60) : 0), my = 78 - braco * 18;
    poli(c, P.g, [[25, 58], [34, 56], [40, my + 4], [33, my + 8]]); poli(c, P.w, [[27, 57], [35, 57], [41, my + 1], [35, my + 6]]);
    poli(c, P.s, [[35, my + 1], [40, my - 1], [mx + 1, my], [mx + 1, my + 6], [38, my + 7]]); linha(c, P.d, 38, my + 6, mx, my + 5);
    if (mao === 'telemovel') { caixa(c, mx - 1, my - 21, 7, 27, P.n0, P.n4); R(c, P.e1, mx - 1, my - 18, 1, 21); R(c, P.s, mx - 3, my, 7, 6); R(c, P.d, mx - 3, my + 2, 7, 1); R(c, P.d, mx - 3, my + 4, 7, 1); return; }
    poli(c, P.s, [[mx - 2, my - 1], [mx + 5, my - 8], [mx + 8, my - 6], [mx + 6, my + 6], [mx - 1, my + 7]]); for (let i = 0; i < 3; i++) R(c, P.s, mx + 3 + i * 3, my - 11 + i, 2, 8); R(c, P.s, mx - 1, my - 6, 2, 6); R(c, P.d, mx + 1, my + 4, 5, 2);   // mão aberta
  }

  const figura = o => { const [f, c] = tela(120, 132); grande(c, o); return f; };
  const retrato = (c, x, y, o) => comContorno(c, x, y, 120, 132, d => grande(d, o));
  // FALAS — cada legenda fica no ecrã até se carregar em Enter; serve todas as cutscenes. Uma legenda que só cresce ("Ecco!" → "Ecco! Full size!") conta como a mesma.
  // `passo` faz andar o tempo q de um plano com `dura` segundos e pára-o no instante antes de a legenda mudar. Enter antes disso acelera até lá.
  const Falas = (() => {
    let ativo = false, quem = '', frase = '', segue = false, parado = false, livre = false, rapido = false, q0 = 0, tocado = 0;
    const limpa = () => { quem = frase = ''; segue = parado = livre = rapido = false; q0 = tocado = 0; };
    return {
      comeca() { limpa(); ativo = true; }, acaba() { limpa(); ativo = false; },
      passo(dt, q, dura, sons) {                                                             // devolve o novo q, ou null quando o plano acaba
        if (frase && Motor.premiu('Enter', 'Space')) { rapido = !parado; parado = false; livre = true; Motor.som('avanca'); }
        if (parado) return q0;
        const novo = q + dt * (rapido ? 10 : 1); q0 = q;
        if (novo >= dura && frase && !segue && !livre) { parado = true; return q; }
        Motor.marcas(sons, Math.max(q, tocado), novo); tocado = Math.max(tocado, novo);      // depois de uma espera, nenhum efeito toca duas vezes
        if (novo < dura) return novo;
        if (rapido) window.Som?.corta(); limpa(); return null;
      },
      // A legenda que se vê agora: a pedida pelo plano ou, à espera de Enter, a anterior. `solta` é para as que não esperam (créditos).
      legenda(k, t, solta) {
        if (!ativo || t === frase) return [k, t];
        if (frase && !segue && !livre && !t.startsWith(frase)) { parado = true; return [quem, frase]; }
        quem = k; frase = t; segue = !!solta; livre = rapido = false; return [k, t];
      },
      botao(c) {
        if (!ativo || !frase || segue) return; const toca = Motor.toque || matchMedia('(pointer: coarse)').matches, t = toca ? 'Tap ▸' : 'Enter ▸', l = toca ? 36 : 48;
        caixa(c, 314 - l, 134, l, 13, P.n1, parado ? P.a1 : P.n4); texto(c, t, 314 - l / 2, 137, parado ? P.a1 : P.n5, 'centro');
      },
      get parado() { return parado; }, get frase() { return frase; }
    };
  })();
  // quem: 's' Stivardo, 'r' Tristan, 'i' a IA, 'n' a Isotta, '' narrador
  function faixa(c, quem, t, solta) { [quem, t] = Falas.legenda(quem, t || '', solta); window.Som?.diz(quem, t);                                                              // barras de cinema e legenda
    R(c, P.k, 0, 0, 320, 14); R(c, P.k, 0, 150, 320, 30); R(c, P.c2, 0, 13, 320, 1); R(c, P.c2, 0, 150, 320, 1); texto(c, 'Esc skip', 314, 3, P.n4, 'dir');
    if (t) { const ls = partir(t, 306); ls.forEach((l, i) => texto(c, l, 160, (ls.length > 1 ? 156 : 161) + i * 11, { s: P.Y, r: P.c3, i: P.m2, n: '#8fe0d0' }[quem] || P.p, 'centro')); }
    Falas.botao(c);
  }
  function escala(c, valor, nota) { faixa(c, '', ''); texto(c, valor, 160, 154, P.e1, 'centro', 2, P.t0); texto(c, nota, 160, 171, P.p, 'centro'); }
  function raio(c, x0, y0, x1, y1, t) {
    const n = 9; let a, b;
    for (const [esp, cor] of [[7, P.e0], [4, P.e1], [2, P.br]]) { a = x0; b = y0; for (let i = 1; i <= n; i++) { const k = i / n, w = i < n ? Math.sin(t * 50 + i * 2.7) * 3 : 0, x = entre(x0, x1, k), y = entre(y0, y1, k) + w; linha(c, cor, a, b, x, y, esp); a = x; b = y; } }
  }
  function telemovel(c, x, y, aceso) {                                                      // aberto, com o chip à vista
    caixa(c, x, y, 22, 40, P.n3, P.k); R(c, P.n0, x + 2, y + 2, 18, 36); R(c, P.t1, x + 4, y + 5, 14, 1); R(c, P.t1, x + 4, y + 33, 14, 1); R(c, P.t1, x + 17, y + 6, 1, 28);
    R(c, P.c2, x + 5, y + 26, 12, 5); caixa(c, x + 6, y + 12, 10, 10, aceso ? P.e2 : P.t2, P.c3); R(c, aceso ? P.br : P.e1, x + 9, y + 15, 4, 4);
  }
  function caindo(c, x, y, volta, esc = 1) { const f = Arte.imagem('steve-baixo-1'), l = Math.max(1, Math.round(f.width * esc)), a = Math.max(1, Math.round(f.height * esc)); c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(Math.round(volta) * Math.PI / 2); c.drawImage(f, -l >> 1, -a >> 1, l, a); c.restore(); }
  // Aproxima um cenário parado à volta de (x, y).
  function zoom(c, nome, k, x, y) { const l = 320 / k, a = 180 / k; c.drawImage(Cenarios.de(nome), Math.max(0, Math.min(320 - l, x - l / 2)), Math.max(0, Math.min(180 - a, y - a / 2)), l, a, 0, 0, 320, 180); }
  function tracos(c, t, n, x0, x1, vel) { for (let i = 0; i < n; i++) { const x = x0 + (i * 53) % (x1 - x0), y = 150 - (t * vel + i * 47) % 140; linha(c, i % 3 ? P.e0 : P.e2, x, y, x, y + 7); } }

  // Bancada vista de perto: o Stivardo à esquerda, o telemóvel no suporte, o laser à direita.
  const TX = 178, TY = 72;                                                                  // canto do telemóvel
  function frente(c, t, carga) {
    c.drawImage(Cenarios.de('escuro'), 0, 0); roda(c, 292, 40, 24, 12, t * .4, [P.k, '#2a1a22', '#3b2530', '#4d303a']);
    R(c, P.k, 140, 124, 180, 27); R(c, P.n4, 140, 125, 180, 3); R(c, P.n2, 140, 128, 180, 23); for (let x = 146; x < 320; x += 10) R(c, P.n1, x, 126, 2, 1);
    Cenarios.laser(c, 236, 92); Cenarios.suporte(c, TX + 11, 125); telemovel(c, TX, TY, carga > 0 && t % .4 < .2);
    if (carga > 0) { for (let i = 0; i < 6; i++) if (carga * 6 > i) { R(c, P.e1, 262 + i * 20, 73, 4, 38); R(c, P.br, 263 + i * 20, 73, 1, 38); } elipse(c, P.e1, 235, 93, 2 + carga * 5 + Math.sin(t * 30)); elipse(c, P.br, 235, 93, 1 + carga * 3); }
  }

  // ----- Planos: [duração em segundos, desenhar(c, q, t)]. q é o tempo dentro do plano. -----
  const PLANOS = [
    [3.6, (c, q, t) => {                                                                    // 1. Milão
      c.drawImage(Cenarios.de('polimi'), 0, 0); const x = entre(20, 160, q / 3);
      if (Math.sin(t * 7) > .92) R(c, P.k, 50, 114, 4, 4);                                  // candeeiro que falha
      Arte.steve(c, { x, y: x > 150 ? 144 : 149, dir: x > 158 ? 'cima' : 'lado', lado: 1, anda: q < 3 }, t);
      faixa(c, '', 'Politecnico di Milano, 11:47 PM. Lights still on.');
    }],
    [4.2, (c, q, t) => {                                                                    // 2. Laboratório
      c.drawImage(Cenarios.de('laboratorio'), 0, 0); roda(c, 268, 58, 22, 12, t * .4); roda(c, 292, 84, 11, 8, -t * .8);
      Arte.vapor(c, 228, 112, t); Arte.steve(c, { x: entre(-10, 172, q / 2.4), y: 146, dir: 'lado', lado: 1, anda: q < 2.4 }, t);
      q < 2.2 ? faixa(c, '', 'Nanophotonics Lab. Professor Stivardo is working late. Again.') : faixa(c, 's', 'Allora... where did I put my laser goggles?');
    }],
    [4.4, (c, q, t) => {                                                                    // 3. Encontra o telemóvel (com os óculos na testa)
      c.drawImage(Cenarios.de('escuro'), 0, 0); roda(c, 292, 46, 24, 12, t * .4, [P.k, '#2a1a22', '#3b2530', '#4d303a']); caixa(c, 196, 118, 150, 7, P.c2); R(c, P.c3, 197, 119, 148, 1); caixa(c, 206, 124, 7, 34, P.c1);
      Cenarios.brilho(c, P.e1, 128, 78, 56 + Math.sin(t * 5) * 5, 50); retrato(c, 60, 23, { braco: entre(.2, 1.15, q / .9), mao: 'telemovel' });
      faixa(c, 's', q < 2.6 ? 'Mamma mia. A phone, lost in my lab ten years ago...' : '...and it is still ON?');
    }],
    [6.3, (c, q, t) => {                                                                    // 4. O chip por trás do vidro
      zoom(c, 'vidro', entre(1, 1.4, q / 5.8), 164, 108);
      faixa(c, 's', q < 2.1 ? 'Transistors of two nanometres. In a phone this old?' : q < 4.4 ? 'Impossibile! Ten years ago, nobody could build this.' : 'So who did? And how? I must know.');
    }],
    [7, (c, q, t) => {                                                                      // 5. A mesa ótica: quer descobrir como o chip foi feito
      c.drawImage(Cenarios.de('mesa'), 0, 0); const pos = q > 1.6;
      for (let i = 0; i < 3; i++) R(c, (t * 3 + i | 0) % 3 ? P.r0 : P.r1, 290 + i * 8, 34, 4, 4);
      if (pos) telemovel(c, 81, 63, false);
      const le = entre(0, 1, (q - 2.8) / 3.6);                                              // o ecrã da análise: o chip aparece linha a linha, o autor não
      caixa(c, 168, 18, 116, 36, P.k, P.c3); R(c, P.n1, 170, 20, 112, 32); texto(c, 'CHIP SCAN', 205, 23, P.e1);
      for (let j = 0; j < 14 * le; j++) for (let i = 0; i < 14; i++) R(c, (i * 7 + j * 5) % 6 < 2 ? P.e1 : (i + j) % 3 ? P.t1 : P.t2, 173 + i * 2, 22 + j * 2, 1 + (i % 2), 1); if (le > 0 && le < 1) R(c, P.br, 172, 22 + Math.floor(14 * le) * 2, 28, 1);
      if (le > .15) texto(c, 'SIZE: 2 nm', 205, 33, P.p); if (le > .5) texto(c, 'MADE BY: ?', 205, 43, t % .7 < .45 ? P.a1 : P.c2);
      if (q > 2.6) { R(c, P.r0, 103, 78, 73, 1); R(c, P.r1, 103 + (t * 90 % 60), 78, 12, 1); }  // feixe fraco de alinhamento
      Arte.steve(c, { x: entre(8, 64, q / 1.5), y: 143, dir: 'lado', lado: 1, anda: q < 1.5 }, t);
      faixa(c, 's', q < 2.6 ? 'The laser will tell me how it was made.' : q < 4.8 ? 'I light the chip, and I read what comes back.' : 'Minimum power. Five milliwatts. Piano, piano...');
    }],
    [4.4, (c, q, t) => {                                                                    // 6. O café cai no painel
      c.drawImage(Cenarios.de('painel'), 0, 0); const cai = entre(0, 1, (q - 1.2) / .5), max = entre(0, 1, (q - 2) / 1.2), a = Math.PI * (1.06 + max * .9) + (max === 1 ? Math.sin(t * 40) * .02 : 0);
      linha(c, P.k, 103, 113, 103 + Math.cos(a) * 36, 113 + Math.sin(a) * 47, 3); linha(c, P.r0, 103, 113, 103 + Math.cos(a) * 34, 113 + Math.sin(a) * 45); elipse(c, P.k, 103, 113, 5); elipse(c, P.c3, 103, 113, 3);
      texto(c, max === 0 ? '5 mW' : max < .35 ? '5 W' : max < .7 ? '5 GW' : '5 TW', 212, 40, max > .7 ? P.r1 : max ? P.a1 : P.v1, 'centro', 2);
      for (let i = 0; i < 3; i++) { const on = max > i / 3; elipse(c, P.k, 188 + i * 24, 100, 7); elipse(c, on ? P.r1 : P.r0, 188 + i * 24, 100, 5); if (on) R(c, P.br, 185 + i * 24, 97, 2, 2); }
      if (cai > .5) { const d = entre(0, 44, (q - 1.5) / 1.4); for (const [x, l, k] of [[226, 9, 1], [238, 6, .7], [214, 5, .55], [204, 4, .35]]) { R(c, '#3a1a0c', x, 88, l, 22 + d * k); R(c, '#6b3416', x + 1, 88, 1, 20 + d * k); } R(c, '#3a1a0c', 200, 86, 56, 8); if (max > 0) for (let i = 0; i < 7; i++) { const g = i * .9 + Math.floor(t * 14) * 1.7; linha(c, i % 2 ? P.a1 : P.br, 214 + Math.cos(g) * 6, 112 + Math.sin(g) * 6, 214 + Math.cos(g) * (12 + i * 2), 112 + Math.sin(g) * (10 + i * 2)); } }
      c.save(); c.translate(272, 78); c.rotate(-Math.round(cai * 6) / 6 * 1.7); poli(c, P.k, [[-15, -14], [15, -14], [10, 14], [-10, 14]]); poli(c, P.br, [[-13, -12], [13, -12], [8, 12], [-8, 12]]); poli(c, P.g, [[4, -12], [13, -12], [8, 12], [2, 12]]); R(c, P.k, 13, -8, 8, 13); R(c, P.br, 14, -6, 5, 9); R(c, '#1a1210', 14, -4, 3, 5); R(c, '#3a1a0c', -12, -13, 24, cai < .5 ? 3 : 5); c.restore(); if (cai > .5) { R(c, '#3a1a0c', 250, 78, 9, 14); R(c, '#6b3416', 251, 79, 1, 12); }
      if (cai === 0) Arte.vapor(c, 272, 60, t);
      faixa(c, 's', q < 1.2 ? 'While it scans, un espresso.' : 'No no no! L\'ESPRESSO!');
    }],
    [4.9, (c, q, t) => {                                                                    // 7. O laser carrega
      const g = entre(.05, 1, q / 4); frente(c, t, g); trama(c, 'rgba(63,224,255,' + (.08 + g * .16).toFixed(2) + ')', 0, 14, 320, 136); retrato(c, 40 + Math.round(Math.sin(t * 40) * g), 23, { braco: 1.2, mao: 'nada', susto: true, t });
      for (let i = 0; i < 8; i++) { const an = i * .8 + t * 6, r = 34 * (1 - (t * 1.6 + i / 8) % 1); R(c, P.e2, 235 + Math.cos(an) * r, 93 + Math.sin(an) * r, 2, 2); }
      q < 2.8 ? faixa(c, '', '5 terawatts for 30 femtoseconds. More than the electric power used by the whole world.') : faixa(c, 's', 'Mannaggia! Off! OFF! SPEGNITI!');
    }],
    [1.8, (c, q, t) => {                                                                    // 8. O disparo: o chip dobra o feixe para cima dele
      const f = figura({ braco: 1.2, mao: 'nada', susto: true, t }); frente(c, t, 1);
      if (q < .5) { retrato(c, 40, 23, { braco: 1.2, mao: 'nada', susto: true, t }); raio(c, 235, 93, entre(235, TX + 11, q / .15), 92, t); elipse(c, P.br, TX + 11, 90, 3 + q * 16); }
      else {
        const par = Math.floor((q - .5) * 5) % 2;                                           // menos de 3 clarões por segundo: não acelerar (epilepsia)
        if (par) { R(c, P.e2, 0, 14, 320, 136); telemovel(c, TX, TY, true); }
        c.drawImage(silhueta(f, par ? P.k : P.e2), 40, 23); raio(c, 235, 93, TX + 11, 90, t); raio(c, TX + 11, 90, 82, 74, t + 1);
        for (let i = 0; i < 10; i++) { const a = i * .63, r = 20 + (q * 90 + i * 9) % 46; linha(c, par ? P.m1 : P.br, 80 + Math.cos(a) * r, 80 + Math.sin(a) * r, 80 + Math.cos(a) * (r + 9), 80 + Math.sin(a) * (r + 9), 2); }
        texto(c, 'ZZAP!', 210, 26, par ? P.m1 : P.a1, 'centro', 4, P.k);
      }
      faixa(c, '', '');
    }],
    [2.6, (c, q, t) => {                                                                    // 9. Encolhe e é puxado para o chip
      frente(c, t, 0); const k = Math.pow(1 - Math.min(1, q / 2.1), 1.6), d = Math.max(.02, k), f = figura({ braco: 1.2, mao: 'nada', susto: true, t }), X = entre(TX + 11, 80, k), Y = 90 - Math.sin(k * Math.PI) * 34;
      telemovel(c, TX, TY, t % .5 < .25); linha(c, P.e0, X, Y, TX + 11, 90, 3); linha(c, P.e2, X, Y, TX + 11, 90);
      c.save(); c.translate(Math.round(X), Math.round(Y)); c.rotate(Math.round((1 - k) * 12) * Math.PI / 4); const l = Math.round(120 * d), a = Math.round(132 * d); if (l > 1) c.drawImage(f, -Math.round(l * .33), -a >> 1, l, a); c.restore();
      if (q > 2.1) { const r = (q - 2.1) * 520; elipse(c, P.e2, TX + 11, 90, r); elipse(c, P.br, TX + 11, 90, r * .7); }
      faixa(c, 's', q < 2.1 ? 'Mammaaaaaa...' : '');
    }],
    [2.6, (c, q, t) => {                                                                    // 10. Mergulho no telemóvel
      zoom(c, 'mergulho', entre(1, 2.1, q / 2.6), 170, 92); const k = entre(1, 2.1, q / 2.6), on = (t * 1.6) % 1;
      for (let i = 0; i < 3; i++) { const r = ((on + i / 3) % 1) * 34 * k; if (r > 2) { elipse(c, i % 2 ? P.e0 : P.e1, 160, 90, r, r * .42); elipse(c, P.n1, 160, 90, Math.max(1, r - 3), Math.max(1, (r - 3) * .42)); } } elipse(c, P.e2, 160, 90, 8 * k, 3 * k);
      tracos(c, t, 7, 130, 190, 160); caindo(c, 160 + Math.sin(t * 5) * 4, entre(26, 82, q / 2.6), 2); texto(c, '1 cm', 14, 22, P.e1, 'esq', 2, P.k);
      faixa(c, 's', 'The phone is GROWING! Or... no. Oh no.');
    }],
    [2.4, (c, q, t) => { zoom(c, 'cidade', entre(1, 2.6, Math.pow(q / 2.4, 1.5)), 168, 84); tracos(c, t, 9, 20, 300, 130); caindo(c, 160 + Math.cos(t * 4) * 14, 78 + Math.sin(t * 3) * 8, t * 5); escala(c, '1 mm', 'from above, a chip is a city at night'); }],
    [2.6, (c, q, t) => {                                                                    // 12. Entre os fios de cobre
      zoom(c, 'cobre', entre(1, 1.7, Math.pow(q / 2.6, 1.4)), 160, 150); tracos(c, t, 12, 138, 182, 210); caindo(c, 160 + Math.sin(t * 6) * 5, entre(20, 104, q / 2.6), t * 6);
      escala(c, q < 1.3 ? '1 µm' : '100 nm', 'copper wires, thinner and thinner');
    }],
    [4, (c, q, t) => {                                                                      // 13. A catedral
      c.drawImage(Cenarios.de('avenida'), 0, 0);
      for (let i = 0; i < 8; i++) { const k = (t * .35 + i / 8) % 1, z = k * k, u = [-2.4, -.8, .8, 2.4][i % 4]; R(c, P.e0, 160 + u * (4 + z * 58) - 1, 82 + z * 66, 1 + z * 4, 1 + z * 2); R(c, P.e1, 160 + u * (4 + z * 58), 82 + z * 66, 1 + z * 2, 1 + z * 2); }
      if (q < .5) caindo(c, 160, entre(10, 130, q / .5), 0); else { if (q < .8) for (const s of [-1, 1]) R(c, P.e2, 160 + s * (14 + (q - .5) * 60), 139, 5, 1); Arte.steve(c, { x: 160, y: 141, dir: q < 1.4 ? 'baixo' : 'cima' }, t); }
      faixa(c, 's', q < 1.4 ? '' : 'Dio mio. It is a cathedral.');
    }]
  ];

  // Efeitos: plano → [instante, efeito]. A música muda quando o laser carrega e acalma na aterragem.
  const SONS = { 2: [[.8, 'clique']], 4: [[1.6, 'clique'], [2.6, 'feixe'], [4.8, 'feixe']], 5: [[1.5, 'cafe'], [2.1, 'alarme'], [3.2, 'alarme']], 6: [[.05, 'carga']], 7: [[.05, 'disparo']], 8: [[.1, 'encolhe']], 9: [[.05, 'queda']], 10: [[.05, 'queda']], 11: [[.05, 'queda']], 12: [[.5, 'pousa']] };
  return {
    get musica() { return plano > 5 && plano < 12 ? 'grandioso' : 'pensar'; },
    get forca() { return plano < 6 ? .25 : plano === 6 ? .65 : plano < 9 ? 1 : plano < 12 ? .8 : .35; },      // a música cresce com o laser e acalma na catedral
    get camadas() { return plano < 3 ? { eco: false, ritmo: false } : undefined; },
    iniciar() { plano = 0; q = 0; Falas.comeca(); },
    atualizar(dt) {
      if (Motor.premiu('Escape')) { window.Som?.corta(); Falas.acaba(); return Motor.mudar(Atrio); }
      q = Falas.passo(dt, q, PLANOS[plano][0], SONS[plano]);
      if (q === null) { q = 0; if (++plano >= PLANOS.length) { Falas.acaba(); Motor.mudar(Atrio); } }
    },
    desenhar(c, t) { PLANOS[Math.min(plano, PLANOS.length - 1)][1](c, q, t); },
    pecas: { Falas, faixa, retrato, figura, telemovel, raio, frente, TX, TY },                      // para as cutscenes do Tristan
    get plano() { return plano; }, duracao: PLANOS.reduce((s, p) => s + p[0], 0)
  };
})();
