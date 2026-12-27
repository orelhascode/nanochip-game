// LOBBY — três transístores verdadeiros vistos por alguém de 10 nm. Cada porta (gate) leva a um nível, e todos voltam aqui.
// À escala: 2 pixels = 1 nm; portas a 45 nm umas das outras, como no nó de 2 nm (slides da semana 1).
window.Atrio = (() => {
  const { P, R, caixa, elipse, linha, texto, roda, trama } = Pixel;
  const PORTAS = [70, 160, 250], LUZ = [P.e1, '#8dffb0', P.m2];
  const PISO = [[2, 98, 316, 80]], CASA = [[0, 113, 66, 39], [60, 124, 24, 22]];                               // o nanotubo e a roda
  const AMIGO = { x: 108, y: 146, lado: 1 };
  let s, chegou = false, contou = false, convidou = false, conversa = 0, onde = null;

  const H = Tristan.historia, CRISTAL = { x: 206, y: 156 };                                                     // o que ele já recordou; o cristal de memória, ganho no nível 2

  // Missão opcional: o convite e a escolha. Quem recusa pode ir lá quando quiser, pela porta da casa.
  const entrar = (sim, nao, fazer) => ({ etiqueta: H.jukebox ? '' : 'OPTIONAL MISSION', opcoes: [{ texto: sim, fazer: () => Motor.mudar(Casa) }, { texto: nao, fazer }] });
  function convite() {
    convidou = true;
    return [
      { quem: 'Tristan', texto: 'You know, in all my time in here I became obsessed with spintronics. Electrons that spin! Finally, some company.' },
      { quem: 'Tristan', texto: 'My skyrmion jukebox is broken. Come to my house and help me fix it?', ...entrar('Andiamo!', 'Maybe later', () => Motor.falar([{ quem: 'Tristan', texto: 'No hurry. The gates come first. My door is the round one, over there.' }])) }];
  }

  // Sítios onde a tecla E faz alguma coisa. As falas estão em memoria/HISTORIA.md.
  const SITIOS = [
    { x: 38, y: 158, r: 20, nome: "Tristan's house", falas: () => [
      { quem: 'Tristan', texto: 'My house. A carbon nanotube, thirty nanometres wide. Stronger than steel, terrible curtains.' },
      { quem: 'Tristan', texto: H.jukebox ? 'Come in! It has music now.' : 'Coming in? The jukebox is still broken.', ...entrar('Go in', 'Stay outside') }] },
    { x: 269, y: 147, r: 17, nome: 'Look at the odd atom', falas: () => [
      { quem: 'Tristan', texto: 'See that one? A phosphorus atom in a crystal of silicon. It has one electron too many, so it gives it away.' },
      { quem: 'Stivardo', texto: 'Che generoso! That is doping: a few atoms like this one, and the crystal conducts.' }] },
    { x: CRISTAL.x, y: CRISTAL.y + 6, r: 17, nome: 'Look at the crystal', se: () => H.lembra, falas: () => [
      { quem: 'Stivardo', texto: 'A phase-change memory. A laser writes it, light reads it, and it needs no power to remember.' },
      { quem: 'Tristan', texto: 'Glass or crystal. Zero or one. Ten years, and it never forgot. I did.' }] },
    { x: AMIGO.x, y: AMIGO.y, r: 20, nome: 'Talk', falas: conversar }
  ];
  function conversar() {
    if (!convidou && !H.jukebox) return convite();
    const n = Motor.feitos.size, f = (quem, texto) => ({ quem, texto }), lista = H.lembra ? [
      n < 3 ? [f('Tristan', 'Isotta must think I ran away from the cake.'), f('Stivardo', 'Then we explain. In person. Andiamo.')]
            : [f('Tristan', 'All three gates! Professor, you are invited to a wedding. If there still is one.')],
      [f('Tristan', H.sabeTudo ? 'I built the thing behind gate three. I would like to be the one who switches it off.' : 'I know the thing behind gate three. I just cannot remember why it frightens me.')]
    ] : n === 0 ? [
      [f('Tristan', 'Gate one is the cleanroom. Six benches, one right order. I just know these things. It is a gift. Or a leak.')],
      [f('Tristan', 'See the three lights up there? On, off, on. I cannot stop staring at the middle one. No idea why.'), f('Stivardo', 'Boh. Somebody should replace the bulb.')],
      [f('Stivardo', 'Nice ring. Why is it on your coat?'), f('Tristan', 'It came with the coat.'), f('Stivardo', 'And the coat?'), f('Tristan', 'It came with me.')],
      [f('Tristan', 'Those green crystals are the contacts. Electrons come in through one and leave through the next.')]
    ] : [
      [f('Tristan', `${n} of 3 gates open! I have lived here all my life and only ever opened my mouth.`)],
      [f('Tristan', 'The whole chip hums louder since you arrived. I think something noticed you.')]
    ];
    return lista[conversa++ % lista.length];
  }

  let img; function cristalzinho() {                                                          // o mesmo cristal da cutscene, em pequeno, num pé de latão
    if (img) return img; const [f, d] = Pixel.tela(24, 30), { poli } = Pixel; img = f;
    poli(d, P.k, [[12, 0], [20, 6], [20, 16], [12, 22], [4, 16], [4, 6]]); poli(d, '#1d5a68', [[12, 1], [19, 7], [19, 15], [12, 21], [5, 15], [5, 7]]); poli(d, '#3f9c98', [[12, 1], [19, 7], [19, 15], [12, 21]]);
    for (const [x, y] of [[6, 8], [9, 11], [7, 14], [10, 6], [9, 16]]) R(d, '#8fe0d0', x, y); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if (i < 2 || j % 3) R(d, P.br, 13 + i * 2, 6 + j * 3); R(d, P.c2, 10, 21, 4, 3); caixa(d, 6, 23, 12, 5, P.c3); return img;
  }
  const bate = (x, y) => !Arte.dentro(PISO, x, y, 5) || Arte.dentro(CASA, x, y) || Math.hypot((x - AMIGO.x) / 1.5, y - AMIGO.y) < 6;
  const porta = () => PORTAS.findIndex(x => Math.abs(x - s.x) < 13 && s.y < 110);
  const sitio = () => SITIOS.filter(k => (!k.se || k.se()) && Math.hypot(s.x - k.x, (s.y - k.y) * 1.3) < k.r).sort((a, b) => Math.hypot(s.x - a.x, s.y - a.y) - Math.hypot(s.x - b.x, s.y - b.y))[0];

  return {
    musica: 'pensar', forca: .15, camadas: { melodia: false, eco: false },                              // o mesmo tema dos puzzles, mais vazio
    falaEmCima: true,                                                                       // a caixa de diálogo não tapa o chão
    iniciar() {
      s = { x: 160, y: 162, v: 70, dir: 'baixo', ...onde }; onde = null;
      if (H.lembra && !contou) {                                                            // acabou de ver a cutscene "The memory"
        chegou = contou = true; conversa = 0;
        return Motor.falar([
          { quem: 'Tristan', texto: 'I had a life. A lab. A wedding. Isotta waited, and I never came.' },
          { quem: 'Stivardo', texto: 'Then we go home, and you tell her why. Gate three, amico. Andiamo!' }]);
      }
      if (chegou) { if (Motor.feitos.size && !convidou && !H.jukebox) Motor.falar(convite()); return; }     // convida quando se volta do primeiro nível
      chegou = true;
      Motor.falar([
        { quem: 'Stivardo', texto: 'Dio mio... Copper, crystals, columns to the sky. Where am I?' },
        { quem: 'Tristan', texto: 'Inside a chip, my friend! I am Tristan. Born and raised here. Third transistor on the left.' },
        { quem: 'Stivardo', texto: 'A local? Perfetto! Professor Stivardo, piacere. How do I get out?' },
        { quem: 'Tristan', texto: 'Out? Out of what? There are three gates. Force is useless: in here, physics is the boss. Start with one.' }]);
    },
    dica: () => H.lembra ? 'Gate three is open now. The core is behind it.' : 'Walk up to a gate and press E. Number one, on the left, is the best place to start.',
    atualizar(dt) {
      if (Motor.premiu('Escape')) return Motor.mudar(Titulo);
      if (Tristan.atalho()) return;
      Motor.mover(s, dt, bate);
      if (!Motor.agir()) return;
      const i = porta(), k = sitio();
      if (i >= 0) Motor.som(i === 2 && !H.lembra ? 'trancada' : 'entra'); else if (k) Motor.som('confirma');
      if (i === 2 && !H.lembra) Motor.falar([{ quem: 'Tristan', texto: 'Gate three will not move. It is waiting for the light of gate two.' }]);
      else if (i === 2 && !H.sabeTudo) Motor.mudar(Tristan.autor);                          // acaba no nível 3
      else if (i >= 0) Motor.mudar(Motor.niveis[i]); else if (k) Motor.falar(k.falas());
    },
    desenhar(c, t) {
      c.drawImage(Cenarios.de('lobby'), 0, 0);
      const i = porta(), k = sitio();
      for (let n = 0; n < 5; n++) { const x = (t * 60 + n * 70) % 340 - 10; R(c, P.e0, x - 6, 24, 6, 1); R(c, P.e1, x, 23, 3, 2); }                 // corrente no fio de cobre de cima
      [25, 115, 205, 295].forEach((x, n) => { if ((t * 1.3 + n * .7) % 3 < .5) { const p = ((t * 1.3 + n * .7) % 3) * 2; linha(c, P.br, x - 16 + p * 14, 80 - p * 12, x - 12 + p * 14, 84 - p * 12); } });    // reflexo nos cristais
      PORTAS.forEach((x, n) => {
        for (let e = 0; e < 6; e++) { const y = 176 - ((t * (26 + n * 4) + e * 29) % 78), d = e % 2 ? -7 : 5; R(c, P.e0, x + d, y + 1, 2, 4); R(c, P.e1, x + d, y, 2, 2); }                       // eletrões que sobem pelas aletas
        if (n === 0) for (let e = 0; e < 5; e++) { const d = [-7, 6, -11, 0, 10][e], fim = e < 2 ? 84 : 68, y = 64 + (t * 22 + e * 13) % 26; if (y < fim) { R(c, '#8e44d9', x + d, y, 2, 4); R(c, P.br, x + d, y + 3, 2, 1); } }     // luz: só passa nas aberturas da máscara
        if (n === 1) { const a = Math.sin(t * 1.4) * 9; linha(c, P.v0, x, 86, x + a, 62, 3); linha(c, P.br, x, 86, x + a, 62); }
        if (n === 2) for (let e = 0; e < 16; e++) if (Math.sin(t * 3 + e * 2.1) > .5) R(c, P.br, x - 10 + (e % 4) * 7, 67 + (e >> 2) * 9, 2, 2);
        const feito = Motor.feitos.has(n + 1); elipse(c, P.k, x, 43, 4); elipse(c, feito ? P.v1 : P.c1, x, 43, 3); if (feito) { R(c, P.br, x - 2, 43); R(c, P.br, x - 1, 44); R(c, P.br, x, 43); R(c, P.br, x + 1, 42); }
        if (n === i) { trama(c, 'rgba(255,255,255,.3)', x - 14, 62, 28, 36, Math.floor(t * 8)); for (const l of [-1, 1]) R(c, LUZ[n], x + l * 24, 50, 1, 46); }
      });
      if (!H.lembra) { for (const d of [-9, 0, 9]) { R(c, P.k, 249 + d, 61, 4, 37); R(c, P.c2, 250 + d, 61, 2, 37); } caixa(c, 243, 76, 15, 12, P.c3); R(c, P.k, 249, 80, 3, 5); }   // porta 3 trancada
      else c.drawImage(cristalzinho(), CRISTAL.x - 12, CRISTAL.y - 22);
      linha(c, P.k, 62, 135, 72, 135, 3); linha(c, P.c3, 62, 134, 72, 134); roda(c, 72, 134, 10, 8, t);                                                     // a roda movida a eletrões
      if (Math.floor(t * 2) % 2) R(c, P.br, 269, 147); { const a = t * 2.4; R(c, P.e1, 269 + Math.cos(a) * 9, 147 + Math.sin(a) * 5, 2, 2); }             // o eletrão a mais do fósforo
      const b = Math.sin(t * 3); elipse(c, b > 0 ? P.e0 : P.t2, 160, 160, 7 + Math.round(b), 2);
      [[s, Arte.steve], [AMIGO, Arte.amigo]].sort((a, z) => a[0].y - z[0].y).forEach(([p, f]) => f(c, p, t));
      Arte.barra(c, 'THE ATRIUM');
      if (Motor.aFalar) return;
      if (i >= 0) Arte.placa(c, i === 2 && !H.lembra ? 'E  Locked' : `E  ${Motor.niveis[i].nome}`, 160, 172, P.a1); else if (k) Arte.placa(c, `E  ${k.nome}`, 160, 172, P.a1);
      else if (t % 1 < .7 && s.y > 158) Arte.placa(c, Motor.toque ? 'use the cross' : 'WASD or arrows', 90, 172, P.n5);
    },
    limpa() { chegou = contou = convidou = false; conversa = 0; },                          // novo jogo
    vir(x, y) { onde = { x, y }; Motor.mudar(this); },                                      // voltar ao lobby num sítio certo
    get estado() { return { s, porta: porta(), sitio: sitio()?.nome }; }
  };
})();
