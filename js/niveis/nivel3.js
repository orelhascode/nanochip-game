// NÍVEL 3 — POR CONSTRUIR. Só tem a sala vazia. O que deve ser: memoria/niveis/NIVEL_3.md. Exemplo completo: nivel1.js
(() => {
  const PISOS = [[14, 84, 292, 44]];
  let fundo, s, amigo;
  const bate = (x, y) => !Arte.dentro(PISOS, x, y, 5);
  Motor.nivel({
    id: 3, nome: '3 The Core', semana: '6 e 7',
    iniciar() {
      fundo = fundo || Arte.chao(PISOS, 3);
      s = { x: 34, y: 108, v: 66, dir: 'lado', lado: 1 }; amigo = { x: 62, y: 102, lado: -1 };
      Motor.falar([{ quem: 'Tristan', texto: 'The core. Transistor gates and, at the far end, the thing that thinks.' }, { quem: 'Tristan', texto: 'The boss lives here. It is on holiday for now, because this level does not exist yet.' }]);
    },
    dica: () => 'This level is not built yet. Walk to the right to leave.',
    atualizar(dt) {
      if (Motor.premiu('Escape') || s.x > 298) return Motor.mudar(Atrio);
      Motor.mover(s, dt, bate);
    },
    desenhar(c, t) {
      c.drawImage(fundo.f, 0, 0); Arte.vida(c, fundo, t, PISOS);
      Arte.placa(c, 'Not built yet', 160, 60, Arte.P.a1);
      Arte.amigo(c, amigo, t); Arte.steve(c, s, t);
      Arte.barra(c, this.nome);
    }
  });
})();
