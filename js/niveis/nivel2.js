// NÍVEL 2 — POR CONSTRUIR. Só tem a sala vazia. O que deve ser: memoria/niveis/NIVEL_2.md. Exemplo completo: nivel1.js
(() => {
  const PISOS = [[14, 84, 292, 44]];
  let fundo, s, amigo;
  const bate = (x, y) => !Arte.dentro(PISOS, x, y, 5);
  Motor.nivel({
    id: 2, nome: '2 The Forest of Light', semana: '5',
    iniciar() {
      fundo = fundo || Arte.chao(PISOS, 2);
      s = { x: 34, y: 108, v: 66, dir: 'lado', lado: 1 }; amigo = { x: 62, y: 102, lado: -1 };
      Motor.falar([{ quem: 'Tristan', texto: 'A forest of nanopillars. Each one delays the light a little.' }, { quem: 'Tristan', texto: 'You will bend light here with a metasurface. It will be beautiful. Once somebody builds it.' }]);
    },
    dica: () => 'This level is not built yet. Walk to the right to go on.',
    atualizar(dt) {
      if (Motor.premiu('Escape')) return Motor.mudar(Atrio);
      if (s.x > 298) return Motor.concluir(2);                                                // provisório: sem puzzle, sair pela direita conta como ganho, para a história seguir
      Motor.mover(s, dt, bate);
    },
    desenhar(c, t) {
      c.drawImage(fundo.f, 0, 0); Arte.vida(c, fundo, t, PISOS);
      Arte.placa(c, 'Not built yet: walk right to go on', 160, 60, Arte.P.a1);
      Arte.amigo(c, amigo, t); Arte.steve(c, s, t);
      Arte.barra(c, this.nome);
    }
  });
})();
