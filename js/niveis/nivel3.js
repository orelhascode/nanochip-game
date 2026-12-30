// NÍVEL 3 — O Núcleo. A porta de saída é guardada por um neurónio de memristores que se esqueceu da chave 1 0 1.
// Desenho, parâmetros e fontes: memoria/niveis/NIVEL_3.md. A física está em Fisica.ponte, neuronio e aprende.
(() => {
  const LIMIAR = 15, INICIO = [6, 0, 6], CHAVE = [1, 0, 1], IMPULSOS = 5;                    // µA; nº de impulsos antes de a IA se esquecer
  const PISOS = [[10, 100, 300, 56]], ANDA = [[10, 112, 300, 44]];
  const COL = [34, 91, 148], ALAVANCA = 220, PORTA = 280;
  // A tua chave passa primeiro; depois chegam as descargas, que são todas as outras combinações.
  const FILA = [CHAVE, [1, 0, 0], [1, 1, 1], [0, 1, 0], [0, 1, 1], [1, 1, 0], [0, 0, 1]];
  const ESTADO = { off: ['LOCKED', 'n5'], weak: ['TOO FEW', 'c3'], on: ['LEARNS', 'v1'], leak: ['LEAKS', 'r1'] };
  let fundo, s, amigo, w, vg, impulsos, sinal, fase, q, passo, antes, recado, viuFalha, viuChoque, viuPerda, voltas, abre, ganhou;

  const num = v => v < 0 ? '−' + -v : '' + v, chave = b => b.join(' ');
  const LE = () => passo ? .3 : .5;                                                          // segundos até a porta decidir
  const zona = i => Fisica.ponte(vg[i] / 10), total = b => Fisica.neuronio(b, w), igual = (a, b) => a.every((x, i) => x === b[i]);
  const bate = (x, y) => !Arte.dentro(ANDA, x, y, 5);
  const diz = (texto, cor = 'p', dura = 4.5) => { recado = { texto, cor, dura }; };
  const sitio = () => COL.findIndex(x => Math.abs(s.x - x) < 20);
  const naAlavanca = () => Math.abs(s.x - ALAVANCA) < 18;
  function esquece() { w = INICIO.slice(); impulsos = IMPULSOS; sinal = null; }

  // A porta lê a tua chave e a seguir as descargas. Pára na primeira resposta errada.
  function exame() { fase = 'exame'; passo = 0; q = 0; sinal = FILA[0]; Motor.som('cargaCurta'); }
  function avaliaPasso() {
    const quer = passo === 0, abriu = total(sinal) >= LIMIAR; abre = abriu;
    if (abriu === quer) { Motor.som(quer ? 'entra' : 'trancada'); return; }
    Motor.som('errado');
    if (quer) falhou(); else { fase = 'choque'; q = 0; antes = s.x; Motor.som('estoura'); }
  }
  function falhou() {
    fase = 'livre'; s.x = 252; const conta = total(sinal);
    if (impulsos <= 0) return gastou();
    if (viuChoque && !viuPerda) {                                                            // ensinou SHUT com as pontes 1 e 3 abertas
      viuPerda = true;
      return Motor.falar([{ quem: 'Tristan', texto: `We unlearned the good weights too: our key gives only ${num(conta)}. Teach OPEN again with gates 1 and 3 on LEARNS.` }]);
    }
    if (viuFalha && ++voltas > 1) return Motor.falar([{ quem: 'Tristan', texto: 'Our key must reach 15. LEARNS on lights 1 and 3, LOCKED on the middle one. Then teach OPEN.' }]);
    if (viuFalha) return diz(`Your key 1 0 1 gives ${num(conta)}. The door needs ${LIMIAR}.`, 'r1');
    viuFalha = true;
    Motor.falar([
      { quem: 'Tristan', texto: '6 + 6 = 12, but the door needs 15. Raise the gates of the lit lights until they say LEARNS.' },
      { quem: 'Tristan', texto: 'LEARNS: enough electrons pass for that weight to change. LOCKED: none pass, it stays. Then go to TEACH.' }
    ]);
  }
  function depoisDoChoque() {
    fase = 'livre'; abre = false; if (impulsos <= 0) return gastou();
    const abertas = soltas(); if (viuChoque && abertas) return Motor.falar([{ quem: 'Tristan', texto: `It opened for ${chave(sinal)} again. ${abertas} still on LEARNS: lock first, then teach the middle one.` }]);
    if (viuChoque && ++voltas > 1) return Motor.falar([{ quem: 'Tristan', texto: 'Always LOCK the weights that already work. LEARNS only on the middle one. Then teach SHUT.' }]);
    if (viuChoque) return diz(`The door opened for the surge ${chave(sinal)}. Correct that.`, 'r1');
    viuChoque = true;
    Motor.falar([
      { quem: 'Stivardo', texto: `Mannaggia! It let me in, then it opened for that surge too: ${chave(sinal)}!` },
      { quem: 'Tristan', texto: 'Weights 1 and 3 are right now, so LOCK their gates. Set LEARNS only on the light our key does not have.' }
    ]);
  }
  function gastou() {
    esquece(); Motor.falar([{ quem: 'Tristan', texto: 'No pulses left, and it slipped back to 6, 0, 6. Lock the good weights before you teach. Again!' }]);
  }

  // O professor diz o que a IA devia ter feito; a regra decide o resto.
  function ensina(alvo) {
    if (!sinal) return diz('Show the door your key first: walk right.', 'a1');
    const abriu = total(sinal) >= LIMIAR;
    if (abriu === alvo) { Motor.som('errado'); return diz('It already does that. No error, nothing to learn.', 'a1'); }
    if (impulsos <= 0) return diz('No pulses left. Try the door.', 'a1');
    const abertas = vg.map((_, i) => zona(i) === 'on');
    if (!abertas.some(Boolean)) { antes = w.slice(); fase = 'escreve'; q = 0; Motor.som('errado'); return diz('No gate says LEARNS: no weight changed.', 'r1'); }
    impulsos--; antes = w.slice(); w = Fisica.aprende(sinal, w, alvo, abertas, LIMIAR);
    fase = 'escreve'; q = 0; Motor.som('empurra');
    if (igual(antes, w)) diz('That light is off, so its weight cannot change.', 'a1');
    else diz(`Total for ${chave(sinal)}: ${num(Fisica.neuronio(sinal, antes))} → ${num(total(sinal))}${total(sinal) >= LIMIAR !== alvo ? '' : total(CHAVE) >= LIMIAR ? '. Try the door!' : `. But our key: ${num(total(CHAVE))}`}`, 'e1');
  }

  // As portas 1 e 3 que ficaram abertas, para o Tristan as nomear.
  const soltas = () => { const l = [0, 2].filter(i => zona(i) === 'on').map(i => i + 1); return l.length === 2 ? 'Gates 1 and 3 are' : l.length ? `Gate ${l[0]} is` : ''; };
  // Em que ponto está o jogador, para as dicas do Tristan.
  function etapa() {
    const on = i => zona(i) === 'on';
    if (!sinal) return 'mostrar';
    if (impulsos <= 0 && (total(CHAVE) < LIMIAR || total(sinal) >= LIMIAR && !igual(sinal, CHAVE))) return 'gasto';
    if (total(CHAVE) < LIMIAR) return !igual(sinal, CHAVE) ? 'perdida' : on(0) && on(2) ? 'abrir' : 'pontes';
    if (igual(sinal, CHAVE) || total(sinal) < LIMIAR) return 'porta ' + chave(w);
    return on(1) && !on(0) && !on(2) ? 'fechar' : 'trancar';
  }
  function ajudas() {
    const e = etapa(), k = sinal && chave(sinal);
    if (e.startsWith('porta')) return [`Our key gives ${num(total(CHAVE))} now, and the door needs ${LIMIAR}. Let us try it.`, 'Walk right, up to the door.'];
    return {
      mostrar: ['Let us see what my AI does with our key. The door is on the right.', 'Walk right, up to the door. It reads our key by itself.'],
      gasto: ['No pulses left. Walk to the door and my AI will start again from 6, 0, 6.'],
      pontes: [`Only lit lights add to the total: ${num(total(CHAVE))}, and the door needs ${LIMIAR}. Which weights (the +6 numbers) must grow?`, 'Weights 1 and 3 must grow. Raise their gates until electrons pass: LEARNS.', 'At gates 1 and 3, press E or Q until they say LEARNS, at +0.2 V. Then go to TEACH.'],
      abrir: ['The gates are ready. Now tell my AI what the door should do: go to TEACH.', 'At TEACH, press E: yes, 1 0 1 should open the door.'],
      perdida: [`We unlearned the good weights too: our key gives only ${num(total(CHAVE))}. Show it to the door again.`, 'Walk to the door with our key. Then teach it again with gates 1 and 3 on LEARNS.'],
      trancar: [`Compare ${k} with our key, 1 0 1. Which light makes the difference?`, `Only the middle weight is wrong. ${soltas() ? soltas() + ' still on LEARNS: lock what already works.' : 'Let only that one learn: raise its gate.'}`, 'Gates 1 and 3: press Q until LOCKED. Middle gate: E until LEARNS. Then go to TEACH.'],
      fechar: [`Only the middle weight can change now. Go to TEACH. Should ${k} open the door?`, `At TEACH, press Q: no, ${k} should not open the door.`]
    }[e];
  }

  // ----- Desenho -----
  function memristor(c, x, peso, t, i) {
    const { P, R, texto } = Pixel, novo = fase === 'escreve' && antes[i] !== peso;
    R(c, P.k, x - 14, 36, 28, 20); R(c, P.n3, x - 13, 39, 26, 14); R(c, P.c3, x - 13, 37, 26, 2); R(c, P.c3, x - 13, 53, 26, 2);
    const g = Math.abs(peso), cor = peso < 0 ? P.r1 : P.e1;
    if (g) { R(c, cor, x - (g >> 1), 39, g, 14); R(c, peso < 0 ? P.m2 : P.e2, x - (g >> 1), 39, 1, 14); }
    if (novo && t % .4 < .2) { R(c, P.a1, x - 14, 36, 28, 1); R(c, P.a1, x - 14, 55, 28, 1); }
    texto(c, (peso > 0 ? '+' : '') + num(peso), x + 17, 42, novo ? P.a1 : peso < 0 ? P.r1 : P.p);
  }
  function transistor(c, x, i, t) {
    const { P, R, caixa, texto } = Pixel, ler = fase === 'exame', z = ler ? 'on' : zona(i), [nome, cor] = ESTADO[z];
    caixa(c, x - 22, 63, 12, 10, P.t2); caixa(c, x + 10, 63, 12, 10, P.t2); R(c, P.n0, x - 10, 64, 20, 8);            // fonte e dreno
    if (z === 'weak') for (const k of [-7, 5]) R(c, P.e1, x + k, 67 + Math.floor(t * 3) % 2, 2, 2);
    if (z === 'on' || z === 'leak') { R(c, P.e0, x - 10, 66, 20, 4); for (let k = 0; k < 5; k++) R(c, P.e2, x - 10 + (k * 4 + Math.floor(t * 12)) % 19, 67, 2, 2); }   // a ponte
    if (z === 'leak') for (let k = 0; k < 4; k++) R(c, P.r1, x - 9 + k * 5, 63 - (Math.floor(t * 6) + k) % 3, 2, 2);             // eletrões na camada errada
    R(c, P.k, x - 9, 58, 18, 5); R(c, P[cor], x - 8, 59, 16, 3);                                                              // porta
    if (fase === 'escreve') {                                                                                                // o impulso atravessa a ponte ou bate na porta fechada
      const u = Math.max(0, Math.min(1, (q - .3) / .2));
      if (z === 'on') { R(c, P.a1, x + 14 - 28 * u, 66, 28 * u, 3); if (u === 1) R(c, P.a1, x - 14, 56, 2, 10); }
      else if (u > 0) { R(c, P.r1, x + 7, 63, 3, 10); }
    }
    if (ler) return texto(c, 'READ', x, 84, P.v1, 'centro');
    const v = vg[i]; texto(c, `${v < 0 ? '−' : v ? '+' : ''}0.${Math.abs(v)}V`, x, 76, P.p, 'centro'); texto(c, nome, x, 85, P[cor], 'centro');
  }
  function painel(c, t) {
    const { P, R, caixa, elipse, linha, texto } = Pixel, b = sinal || [0, 0, 0], corre = fase === 'exame' || fase === 'choque', cores = [P.r1, P.v1, P.e1];
    caixa(c, 6, 18, 234, 77, P.n0, P.c3);
    COL.forEach((x, i) => {
      const f = b[i] ? P.e1 : P.n3;
      R(c, f, x, 31, 1, 6); linha(c, f, x - 14, 56, x - 14, 62); R(c, f, x, 56, 1, 1); R(c, f, x - 14, 56, 15, 1); 
      elipse(c, P.c2, x, 26, 5); elipse(c, b[i] ? cores[i] : P.n2, x, 26, 4); if (b[i]) R(c, P.br, x - 2, 24, 2, 2);
      texto(c, sinal ? '' + b[i] : '?', x + 9, 23, b[i] ? P.br : P.n5);
      memristor(c, x, w[i], t, i); transistor(c, x, i, t);
      if (corre && b[i] && w[i]) for (let k = 0; k < 3; k++) { const u = (t * 1.6 + k / 3) % 1; R(c, P.br, x - 1, 32 + u * 24, 2, 2); }
    });
    R(c, P.n4, 48, 74, 156, 1); R(c, P.n4, 203, 74, 1, 24);                                                                   // fio que traz o impulso de TEACH
    if (fase === 'escreve') { const u = Math.min(1, q / .3); R(c, P.a1, 203 - 155 * u, 74, 155 * u + 1, 2); R(c, P.a1, 203, 74, 2, 24); }
    // O balde: soma as correntes. A marca é o limiar do neurónio.
    const v = sinal ? fase === 'exame' ? Math.min(1, q / LE()) * total(b) : total(b) : 0, alto = Math.max(0, Math.min(22, v)) * 3, chega = total(b) >= LIMIAR;
    caixa(c, 205, 21, 30, 70, P.k, P.c2); R(c, chega && sinal ? P.v1 : P.e0, 207, 89 - alto, 26, alto);
    R(c, P.a1, 203, 89 - LIMIAR * 3, 34, 1); texto(c, '15', 201, 89 - LIMIAR * 3 - 3, P.a1, 'dir', 1, P.k);
    if (sinal) texto(c, num(Math.round(v)), 220, 80, P.br, 'centro', 1, P.k);
  }
  function guarda(c, t) {
    const { P, R, caixa, elipse, linha, texto } = Pixel, mau = fase === 'choque', x = PORTA, olha = Math.max(-8, Math.min(6, (s.x - x) / 24));
    elipse(c, P.k, x, 34, 28, 14); elipse(c, P.m1, x, 34, 27, 13); elipse(c, P.n0, x, 34, 24, 10); elipse(c, P.m2, x + olha, 34, 8); elipse(c, P.k, x + olha, 34, 5); R(c, P.br, x + olha - 3, 31, 2, 2);
    for (let i = -2; i <= 2; i++) R(c, P.c1, x + i * 11, 25, 1, 19);
    caixa(c, x - 27, 59, 54, 43, P.c1, P.c3); R(c, P.k, x - 23, 63, 46, 39);
    const largo = abre || fase === 'fim' ? 5 : 22; if (abre || fase === 'fim') R(c, mau ? P.a1 : P.e2, x - 18, 64, 36, 38);
    for (const l of [x - 22, x + 22 - largo]) { R(c, P.c2, l, 64, largo, 38); R(c, P.c3, l, 64, largo, 1); for (let y = 68; y < 100; y += 10) R(c, P.c4, l + 2, y, 1, 1); }
    // Uma descarga à espera do outro lado: vê-se pela frincha.
    if (fase === 'exame' && passo > 0 && !abre) for (let y = 65; y < 100; y += 4) R(c, P.a1, x - 1 + (y + Math.floor(t * 20)) % 3, y, 1, 3);
    if (mau) for (let k = 0; k < 4; k++) { const y0 = 112 + k * 11; for (let u = 0; u < 8; u++) linha(c, k % 2 ? P.a1 : P.br, x - u * 18, y0 + (u % 2 ? 5 : -3), x - (u + 1) * 18, y0 + (u % 2 ? -3 : 5), 2); }
    if (sinal && (fase !== 'exame' || q > LE())) texto(c, total(sinal) >= LIMIAR ? 'OPEN' : 'SHUT', x, 50, total(sinal) >= LIMIAR ? P.v1 : P.r1, 'centro', 1, P.k);
  }
  function bancadas(c, t) {
    const { P, R, caixa, texto } = Pixel, i = sitio();
    COL.forEach((x, k) => { const [, cor] = ESTADO[zona(k)]; caixa(c, x - 16, 98, 32, 12, k === i ? P.c3 : P.c1, k === i ? P.a1 : P.k); texto(c, 'GATE', x - 2, 100, k === i ? P.k : P.p, 'centro'); R(c, P[cor], x + 12, 101, 2, 6); });
    const a = naAlavanca(); caixa(c, ALAVANCA - 18, 98, 36, 12, a ? P.c3 : P.c1, a ? P.a1 : P.k); texto(c, 'TEACH', ALAVANCA, 100, a ? P.k : P.p, 'centro');
    for (let k = 0; k < IMPULSOS; k++) R(c, k < impulsos ? P.a1 : P.n3, ALAVANCA - 12 + k * 5, 111, 3, 3);
  }
  function rodape(c) {
    const i = sitio();
    if (recado) return Arte.placa(c, recado.texto, 160, 172, Pixel.P[recado.cor]);
    if (fase === 'exame') return Arte.placa(c, passo ? `Surge ${chave(sinal)} at the door...` : 'Your key: 1 0 1', 160, 172, Pixel.P.p);
    if (fase !== 'livre') return;
    if (i >= 0) Arte.placa(c, `E raise   Q lower   ${ESTADO[zona(i)][0] === 'LEARNS' ? 'Electrons pass: it can learn' : zona(i) === 'leak' ? 'Too high: electrons leak' : zona(i) === 'weak' ? 'Too few electrons to learn' : 'No electrons: weight is kept'}`, 160, 172, Pixel.P.a1);
    else if (naAlavanca()) Arte.placa(c, sinal ? `Should ${chave(sinal)} open the door?   E yes   Q no` : 'Show the door your key first', 160, 172, Pixel.P.a1);
    else Arte.placa(c, viuFalha && etapa().startsWith('porta') ? 'Walk to the door and test it' : viuFalha ? 'LEARNS: weight can change   LOCKED: it stays' : 'Walk to the door and show your key', 160, 172, Pixel.P.n5);
  }

  Motor.nivel({
    id: 3, nome: '3 The Core', semana: '6 e 7',
    iniciar() {
      fundo = fundo || Arte.chao(PISOS, 3);
      s = { x: 62, y: 136, v: 96, dir: 'lado', lado: 1 }; amigo = { x: 62, y: 120, lado: 1 };
      esquece(); vg = [-2, -2, -2]; fase = 'livre'; q = passo = 0; antes = null; recado = null; voltas = 0; viuFalha = viuChoque = viuPerda = abre = ganhou = false;
      Motor.falar([
        { quem: 'Tristan', texto: 'The way out! My AI guards that door, but it forgot our key: lit, dark, lit. 1 0 1.' },
        { quem: 'Stivardo', texto: 'And how does it decide who gets in?' },
        { quem: 'Tristan', texto: 'By current. Each lit light sends a current through its weight, the number next to it. The tank adds them up.' },
        { quem: 'Tristan', texto: `The gold line is the minimum: ${LIMIAR} µA opens the door. Our key gives only 6 + 6 = 12.` },
        { quem: 'Tristan', texto: `So 1 0 1 must reach ${LIMIAR}, and every other pattern must stay below. That is what we have to teach.` },
        { quem: 'Tristan', texto: 'The gates choose which weights learn. On LEARNS, a weight can change. On LOCKED, it stays as it is.' },
        { quem: 'Stivardo', texto: 'So we change the wrong weights and lock the good ones. Andiamo!' },
        { quem: 'Tristan', texto: 'First, walk to the door and show it our key.' }
      ]);
    },
    etapa, ajudas,                                                                           // o motor mostra-as a quem demora na mesma etapa, ou com H
    atualizar(dt) {
      if (Motor.premiu('Escape')) return Motor.mudar(Atrio);
      if (recado && (recado.dura -= dt) <= 0) recado = null;
      const q0 = q; q += dt;
      if (fase === 'exame') {
        if (q0 < LE() && q >= LE()) avaliaPasso();                                             // q - dt podia falhar por arredondamento e a porta abria sem conta
        if (fase === 'exame' && q > (passo ? .65 : 1.1)) {
          abre = false; q = 0;
          if (++passo < FILA.length) sinal = FILA[passo];
          else { fase = 'fim'; abre = true; sinal = CHAVE; }
        }
        return;
      }
      if (fase === 'choque') { s.x = antes - (antes - 190) * Math.min(1, q / .5); if (q > 1) depoisDoChoque(); return; }
      if (fase === 'escreve') { if (q > .8) fase = 'livre'; return; }
      if (fase === 'fim') {
        if (ganhou) return; ganhou = true;
        return Motor.falar([
          { quem: 'Stivardo', texto: 'Ecco! It opens for us, and for nobody else.' },
          { quem: 'Tristan', texto: 'The dark light was part of the key. All this time.' }
        ], () => Motor.concluir(3));
      }
      Motor.mover(s, dt, bate);
      const i = sitio(), d = Motor.premiu('KeyE', 'Space') - Motor.premiu('KeyQ');
      if (i >= 0 && d) { vg[i] = Math.max(-2, Math.min(4, vg[i] + 2 * d)); recado = null; Motor.som(zona(i) === 'on' ? 'confirma' : 'muda'); }
      else if (naAlavanca() && d) ensina(d > 0);
      if (fase === 'livre' && s.x > 262) { recado = null; exame(); }
    },
    desenhar(c, t) {
      c.drawImage(fundo.f, 0, 0); Arte.vida(c, fundo, t, PISOS);
      painel(c, t); guarda(c, t); bancadas(c, t);
      Pixel.texto(c, 'GOAL: open for 1 0 1, shut for all others', 160, 146, Pixel.P.a1, 'centro', 1, Pixel.P.k);
      [[amigo, Arte.amigo], [s, Arte.steve]].sort((a, b) => a[0].y - b[0].y).forEach(([p, f]) => f(c, p, t));
      rodape(c); Arte.barra(c, this.nome);
    },
    get estado() { return { w: w.slice(), vg: vg.slice(), impulsos, sinal, fase, passo, recado: recado?.texto, s }; }
  });
})();
