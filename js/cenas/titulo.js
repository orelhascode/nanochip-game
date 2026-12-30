// TÍTULO — ecrã de arcade. Enter começa a história; 1, 2 e 3 vão direitos a um nível (para o júri); 4 e 5 mostram as cutscenes do Tristan; 6, a casa dele; 7, o final.
window.Titulo = (() => {
  const { P, R, caixa, texto, roda, tela, trama, elipse } = Pixel;
  let m, logo, acordado = false;
  function fazerLogo() {
    const [f, c] = tela(264, 52), T = 'NANOCHIP';
    for (const [i, j] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, 1], [-1, 1], [1, -1], [3, 4], [2, 5], [4, 5]]) texto(c, T, 132 + i, 6 + j, P.k, 'centro', 5);
    texto(c, T, 134, 9, P.c0, 'centro', 5);
    const [q, d] = tela(264, 52); texto(d, T, 132, 6, P.br, 'centro', 5); d.globalCompositeOperation = 'source-in';
    [[0, 11, P.br], [11, 6, P.c4], [17, 6, P.c3], [23, 4, P.c1], [27, 4, P.c2], [31, 5, P.c3], [36, 9, P.c4]].forEach(([y, a, k]) => { d.save(); d.beginPath(); d.rect(0, y, 264, a); d.clip(); d.fillStyle = k; d.globalCompositeOperation = 'source-atop'; d.fillRect(0, y, 264, a); d.restore(); });
    c.drawImage(q, 0, 0); return f;
  }
  return {
    musica: 'festa', forca: .65,
    iniciar() { m = m || Arte.abismo(1); logo = logo || fazerLogo(); },
    atualizar() {
      Cenarios.aquecer();
      Motor.niveis.forEach(n => { if (Motor.premiu('Digit' + n.id)) Motor.mudar(n); });
      if (Tristan.atalho()) return;
      // O browser só deixa haver som depois da primeira tecla ou toque: essa liga a música, e só a seguinte começa o jogo.
      if (!acordado) { acordado = !window.Som || Som.mudo || !!Som.estado.ctx; return; }
      if (Motor.premiu('Enter', 'Space')) { Motor.som('confirma'); Motor.mudar(Cutscene); }
    },
    desenhar(c, t) {
      c.drawImage(m.f, 0, 0); Arte.vida(c, m, t);
      roda(c, 36, 152, 40, 16, t * .5); roda(c, 92, 172, 22, 10, -t * .8 + .5); roda(c, 292, 150, 34, 14, -t * .55); roda(c, 246, 174, 18, 8, t * 1);
      // O processador: pinos de latão e um núcleo que respira.
      for (let i = 0; i < 9; i++) { caixa(c, 116 + i * 10, 76, 5, 74, P.c2); }
      for (let i = 0; i < 5; i++) { caixa(c, 104, 86 + i * 11, 112, 5, P.c2); }
      caixa(c, 111, 82, 98, 62, P.k, P.c3); R(c, P.n1, 113, 84, 94, 58); trama(c, P.n2, 113, 84, 94, 58);
      const b = Math.round(1.5 + Math.sin(t * 2) * 1.5);
      [[34 + b, P.t0], [27 + b, P.t1]].forEach(([r, k]) => elipse(c, k, 160, 113, r, r * .72)); Arte.emblema(c, 160, 113, true);
      c.drawImage(logo, 28, 20 + Math.round(Math.sin(t * 1.6) * 1.5));
      R(c, P.k, 0, 159, 320, 21); R(c, P.c3, 0, 158, 320, 1);
      if (window.Som?.mudo) texto(c, Motor.toque ? 'Sound off: tap M' : 'Sound off: press M', 314, 6, P.a1, 'dir'); else if (!Motor.toque) texto(c, 'M sound', 314, 6, P.n5, 'dir');
      if (t % 1 < .65) texto(c, acordado ? Motor.toque ? 'TAP TO PLAY' : 'PRESS ENTER' : Motor.toque ? 'TAP ANYWHERE' : 'PRESS ANY KEY', 160, Motor.toque ? 166 : 162, P.a1, 'centro');
      if (!Motor.toque) texto(c, '1 2 3 levels   4 5 story   6 house   7 end', 160, 172, P.n5, 'centro');
    }
  };
})();
