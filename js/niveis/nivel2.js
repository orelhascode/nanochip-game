// NÍVEL 2 — A Floresta de Luz
// notas
// const= variavel que tem um valor fixo
// let= variavel cujo valor pode ser editado
(() => {
  // Cada piso é [x, y, largura, altura]. Um só mapa, sem teletransportes entre puzzles.
  const PISOS = [
    [8, 136, 74, 22], [60, 84, 22, 74], [8, 84, 74, 22],
    [8, 32, 22, 74], [8, 32, 110, 22], [96, 32, 22, 54],
    [96, 64, 214, 22], [288, 64, 22, 96], [100, 138, 210, 22]
  ];
  const INICIO = { x: 19, y: 147 };
  const LASERS = [
    { x: 47, y: 136, l: 3, a: 22, ligado: 2, pausa: 2, fase: 0 },
    { x: 60, y: 119, l: 22, a: 3, ligado: 1.6, pausa: 1.6, fase: 1 },
    { x: 43, y: 84, l: 3, a: 22, ligado: 1.5, pausa: 1.3, fase: 0.6 },
    { x: 8, y: 67, l: 22, a: 3, ligado: 2, pausa: 1.4, fase: 2 },

  ];
  let fundo, s, amigo, tempoLaser, aviso, choques;
  // Cada bancada representa uma célula de quatro pilares repetida ao longo da superfície.
  // Os números 0,1,2,3 codificam as fases 0,90,180,270 graus. A altura é um símbolo.
  // SUPOSIÇÃO de jogo: pilares ideais para 532 nm, com passos em nm selecionáveis.
  const onda = 532;
  const passos = [200, 250, 300];
  const postos = [
    { nome:'Complete the ramp', x:43, y:43, porta:65, inicio:[0,1,2,0], alvo:31 },
    { nome:'Reverse the beam', x:125, y:75, porta:267, inicio:[0,1,2,3], alvo:-31 },
    { nome:'Read the crystal', x:272, y:149, porta:132, inicio:[0,1,2,3], alvo:25 }
  ];
  // O Tristan apresenta uma ideia de cada vez, apenas na primeira visita.
  const conversas = [
    [
      {quem:'Tristan', texto:'Each pillar delays the wave. See the steps? Zero, 90, 180 degrees...'},
      {quem:'Stivardo', texto:'A phase staircase! One more step of 90 degrees will steer the beam right.'}
    ],
    [
      {quem:'Tristan', texto:'This sensor is on the left. What if we walk down the staircase instead?'},
      {quem:'Stivardo', texto:'Esatto! Reverse the phase steps and the beam turns the other way.'}
    ],
    [
      {quem:'Tristan', texto:'The steps are right, but the beam misses the crystal. Can we spread the pillars apart?'},
      {quem:'Stivardo', texto:'Yes. The same phase change over more distance gives a smaller angle.'},
      {quem:'Tristan', texto:'Use E to spread them apart, Q to bring them closer. That crystal looks familiar...'}
    ]
  ];
  let bancada, cursor;
  const perto = () => postos.find(p => Math.hypot(s.x-p.x,s.y-p.y) <= 14);
  // A porta só abre depois de confirmar a montagem. As outras mantêm o seu estado.
  const bate = (x,y) => !Arte.dentro(PISOS,x,y,5) ||
    postos.some(p => !p.acertou && Math.abs(y-p.y)<12 && Math.abs(x-p.porta)<9);

  // Semana 5, slides 40-41: uma volta de fase ocupa quatro passos.
  // A diferença é circular: de 270 a 0 avançamos 90 graus.
  // Para padrões irregulares não representamos a distribuição por várias ordens.
  function calcularFeixe(p) {
    const saltos = p.fases.map((fase,i) => (p.fases[(i+1)%4]-fase+4)%4);
    const salto = saltos[0];
    const regular = saltos.every(valor => valor === salto);
    p.angulo = null;
    if (regular && salto === 0) p.angulo = 0;
    if (regular && (salto === 1 || salto === 3)) {
      const modulo = Fisica.metassuperficie(onda, 4*p.passo);
      if (modulo !== null) p.angulo = salto === 1 ? modulo : -modulo;
    }
    // Alvo a 50 px da matriz. Aceitamos um desvio máximo de 2 px no plano do sensor.
    p.desvio = p.angulo === null ? null : 50*Math.tan(p.angulo*Math.PI/180);
    p.alinhado = p.desvio !== null && Math.abs(p.desvio-p.alvo)<=2;
  }

  // Durante a montagem, o Steve fica parado. As setas escolhem a posição.
  // Q/E alteram a peça. Espaço ou seta para cima confirma, inclusive no telemóvel.
  function montar(p) {
    if (Motor.premiu('Escape','ArrowDown','KeyS')) {
      bancada = null;
      return;
    }
    // Só a segunda bancada permite selecionar qualquer um dos quatro pilares.
    if (p === postos[1]) {
      if (Motor.premiu('ArrowRight','KeyD')) cursor = (cursor+1)%4;
      if (Motor.premiu('ArrowLeft','KeyA')) cursor = (cursor+3)%4;
    }
    const delta = Number(Motor.premiu('KeyE')) - Number(Motor.premiu('KeyQ'));
    if (delta) {
      // Na última bancada as fases são fixas. Os limites evitam saltar de 300 para 200 nm.
      if (p === postos[2]) {
        const indice = passos.indexOf(p.passo)+delta;
        if (indice < 0 || indice >= passos.length) return;
        p.passo = passos[indice];
      }
      else p.fases[cursor] = (p.fases[cursor]+delta+4)%4;
      aviso = 0;
      calcularFeixe(p);
      Motor.som('escolhe');
    }
    if (Motor.premiu('Space','Enter','ArrowUp','KeyW')) {
      if (p.alinhado) {
        p.acertou = true;
        bancada = null;
        Motor.som('certo');
      } else {
        Motor.som('errado');
        aviso = 3;
      }
    }
  }

  // O painel mostra a matriz de frente. O eixo positivo aponta à direita.
  // O alvo e a previsão usam a mesma escala e a mesma tangente da colisão.
  function painel(c,p) {
    const { P, R, caixa, texto, linha } = Pixel;
    const final = p === postos[2];
    const cores = [P.e1,P.v1,P.a1,P.m2];
    caixa(c,8,18,304,160,P.k,P.c3);
    caixa(c,11,21,298,154,P.n1,P.c1);
    texto(c,p.nome,19,26,P.c4);
    texto(c,'532 nm',298,26,P.e1,'dir');
    R(c,P.c2,17,37,285,1);
    // À esquerda, a previsão do feixe.
    caixa(c,17,42,139,92,P.n0,P.n4);
    for(let i=0;i<9;i++) R(c,P.n4,86,52+i*5,1,2);
    const alvoX = Math.round(86+p.alvo*0.48);
    caixa(c,alvoX-6,45,13,9,P.k,p.alinhado?P.v1:P.c3);
    R(c,p.alinhado?P.v1:P.a1,alvoX-3,48,7,4);
    if(p.desvio !== null) luz(c,[86,75],[86+p.desvio*0.48,51]);
    else texto(c,'Mixed phases',86,61,P.n5,'centro');
    // Frente de saída da célula repetida, acima dos quatro pilares.
    R(c,P.t2,48,75,77,1);
    // A régua aumenta o espaçamento visual quando se escolhe um passo maior.
    // Escala de 10 nm por píxel para separar os rótulos mesmo a 200 nm.
    const distancia = Math.round(p.passo/10);
    R(c,P.c3,27,94,119,2);
    for(let i=0;i<4;i++) {
      const x = Math.round(86+(i-1.5)*distancia);
      const fase = p.fases[i];
      const altura = 4+fase*4;
      if(!final && cursor===i) caixa(c,x-8,76,17,33,P.n3,P.a1);
      R(c,cores[fase],x-5,94-altura,11,altura);
      R(c,P.br,x-4,95-altura,2,altura-2);
      texto(c,String(fase*90),x,99,P.p,'centro');
    }
    luz(c,[86,130],[86,111]);
    linha(c,P.v1,82,115,86,111);
    linha(c,P.v1,90,115,86,111);
    texto(c,'IN',97,118,P.v1);
    // As leituras dão feedback imediato, incluindo o caso de fases iguais.
    texto(c,'PHASE / degrees',166,45,P.c4);
    if (final) caixa(c,162,57,132,13,P.c0,P.a1);
    texto(c,'Spacing '+p.passo+' nm',166,60,final?P.a1:P.p);
    texto(c,'Period  '+4*p.passo+' nm',166,72,P.p);
    const leitura = p.angulo===null?'mixed':p.angulo.toFixed(1)+' deg';
    texto(c,'Angle   '+leitura,166,84,P.e1);
    texto(c,'90 deg steps:',166,95,P.b);
    texto(c,'sin |a| = 532 / (4p)',166,104,P.b);
    texto(c,final?'Fixed phases':p===postos[0]?'Finish the staircase':'Reverse the steps',166,114,P.c4);
    const dica = p.angulo===null?'Use equal phase steps.' :
      p.angulo===0?'Equal phases send light straight.' :
      Math.sign(p.angulo)!==Math.sign(p.alvo)?'The beam bends the other way.' :
      Math.abs(p.desvio)>Math.abs(p.alvo)?'Too steep. Try a wider pitch.':'Too flat. Try a smaller pitch.';
    // A pista após uma falha fica no painel, sem interromper a experiência.
    const pista = final ? 'More spacing gives a smaller angle.' : dica;
    const ajuda = aviso>0 ? 'Tristan: '+pista : pista;
    texto(c,p.alinhado?'Aligned! Press SPACE or UP to lock.':ajuda,160,137,p.alinhado?P.v1:aviso>0?P.c4:P.a1,'centro');
    texto(c,final?'Q: closer    E: further apart    H: hint':p===postos[0]?'Q/E: change last pillar    H: hint':'Left/Right: slot    Q/E: change    H: hint',160,151,P.p,'centro');
    texto(c,'Space/Up: test      Down: back',160,163,P.e2,'centro');
  }

  function desenharLampada(c, x, y) {

    const { P, R } = Pixel;

    // Suporte
    R(c, P.c0, x - 2, y, 5, 6);
    R(c, P.c3, x - 1, y, 2, 6);

    // Estrutura metálica
    R(c, P.c1, x - 5, y + 5, 11, 3);
    R(c, P.c3, x - 4, y + 5, 9, 2);
    R(c, P.c4, x - 3, y + 5, 7, 1);

    // Vidro luminoso
    R(c, P.c3, x - 4, y + 8, 9, 7);
    R(c, P.a1, x - 3, y + 8, 7, 6);
    R(c, P.h, x - 2, y + 9, 5, 4);
    R(c, P.br, x - 1, y + 9, 3, 3);

    // Base
    R(c, P.c1, x - 4, y + 15, 9, 2);
    R(c, P.c3, x - 3, y + 15, 7, 1);
  }

// CENÁRIO — THE FORGOTTEN LABORATORY
  function desenharLaboratorio(c) {

    const { P, R, caixa } = Pixel;
    // Paredes metálicas do laboratório
    for (let y = 17; y < 166; y += 16) {
      for (let x = 0; x < 320; x += 16) {

        // Percorrer os píxeis de cada placa metálica
        for (let dy = 0; dy < 16; dy++) {
          for (let dx = 0; dx < 16; dx++) {

            const px = x + dx;
            const py = y + dy;

            // Preservar os corredores onde o Steve anda
            if (!Arte.dentro(PISOS, px, py)) {

              let cor = P.n1;

              // Relevo das placas
              if (dx === 0 || dy === 0) {
                cor = P.n3;
              }

              if (dx === 15 || dy === 15) {
                cor = P.n0;
              }

              // Pequenos rebites
              if (dx === 2 && dy === 2) {
                cor = P.c2;
              }

              R(c, cor, px, py, 1, 1);
            }
          }
        }
      }
    }

  // Parede metálica superior
  R(c, P.n1, 0, 17, 320, 14);

  // Tubagem horizontal de cobre
  R(c, P.c0, 0, 19, 320, 7);
  R(c, P.c2, 0, 20, 320, 4);
  R(c, P.c3, 0, 20, 320, 1);

  // Junções da tubagem
  for (let x = 10; x < 320; x += 35) {
    R(c, P.c0, x, 18, 5, 9);
    R(c, P.c3, x + 1, 18, 3, 8);
    R(c, P.c4, x + 1, 19, 1, 6);
  }

      // Painel metálico lateral
      caixa(c, 2, 35, 5, 125, P.n2, P.c2);

      // Parafusos do painel
      for (let y = 40; y < 160; y += 15) {
        R(c, P.c4, 3, y, 2, 2);
      }

      // Bancada científica
      caixa(c, 120, 94, 48, 23, P.c0, P.c3);

      // Superfície da bancada
      R(c, P.c4, 120, 94, 48, 2);

      // Monitor
      caixa(c, 126, 98, 20, 13, P.k, P.c2);

      // Ecrã luminoso
      R(c, P.t1, 128, 100, 16, 9);

      // Dados apresentados no monitor
      R(c, P.e1, 130, 105, 2, 3);
      R(c, P.e1, 134, 102, 2, 6);
      R(c, P.e1, 138, 104, 2, 4);

      // Botões luminosos
      R(c, P.r1, 150, 100, 3, 3);
      R(c, P.v1, 156, 100, 3, 3);

      // Gavetas da bancada
      caixa(c, 150, 106, 14, 7, P.c1, P.c3);
      R(c, P.c4, 155, 108, 4, 1);
    }
  // Decoração estática, desenhada uma vez sobre uma camada transparente.
  let decoracao;
  function montarOficina() {
    const [imagem,c] = Pixel.tela(320,180);
    const { P, R, caixa, elipse, linha } = Pixel;
    desenharLaboratorio(c);

    // Passadiços de aço azulado, com rebordo de cobre e tachas.
    for (let y=31; y<161; y++) {
      for (let x=7; x<311; x++) {
        if (!Arte.dentro(PISOS,x,y)) continue;
        const topo = !Arte.dentro(PISOS,x,y-1);
        const base = !Arte.dentro(PISOS,x,y+1);
        const lado = !Arte.dentro(PISOS,x-1,y) || !Arte.dentro(PISOS,x+1,y);
        const rebite = x%8===2 && y%8===2;
        let cor = rebite ? P.n3 : P.n2;
        if (topo || lado) cor = P.c3;
        if (base) cor = P.c2;
        if (topo && x%14===0) cor = P.c4;
        R(c,cor,x,y);
      }
    }

    function tubo(x,y,l) {
      R(c,P.c0,x,y,l,5);
      R(c,P.c2,x,y+1,l,3);
      R(c,P.c3,x,y+1,l,1);
      for (let i=x+3; i<x+l-2; i+=19) {
        R(c,P.c1,i,y-1,4,7);
        R(c,P.c4,i+1,y-1,1,6);
      }
    }
    function manometro(x,y) {
      elipse(c,P.k,x,y,8);
      elipse(c,P.c3,x,y,7);
      elipse(c,P.c0,x,y,6);
      elipse(c,P.b,x,y,5);
      R(c,P.c1,x,y-4,1,2);

      linha(c,P.r0,x,y+1,x+3,y-3);
      R(c,P.k,x-1,y,3,2);
    }
    function estante(x,y,l) {
      caixa(c,x,y,l,20,P.c0,P.c2);
      R(c,P.k,x+2,y+2,l-4,14);
      for (let i=0; i<Math.floor((l-4)/7); i++) {
        const px=x+4+i*7;
        const altura=7+(i*3)%6;
        R(c,P.t1,px,y+15-altura,4,altura);
        R(c,i%3===0?P.m2:P.e1,px+1,y+18-altura,2,altura-3);
        R(c,P.e2,px,y+15-altura,4,1);
      }
      R(c,P.c4,x+1,y+16,l-2,1);
    }
    tubo(30,72,65);
    tubo(6,123,53);
    tubo(85,89,116);
    tubo(229,91,58);
    tubo(0,160,320);
    estante(34,55,43);
    estante(245,39,39);
    manometro(88,64);
    manometro(20,115);
    manometro(40,115);
    manometro(98,102);
    // Carris de latão e suportes das duas bancadas óticas.
    for (const [x,y,l] of [[120,35,39],[236,113,40],[202,132,49]]) {
      caixa(c,x,y,l,5,P.c1,P.c3);
      R(c,P.c4,x+2,y,l-4,1);
      for (let i=x+4; i<x+l; i+=9) R(c,P.k,i,y+2,2,1);
    }
    for (const x of [15,87,242,305]) {
      for (let j=0; j<12; j++) {
        const largura=4+Math.floor(j/2);
        for(let i=-largura;i<=largura;i++) {
          if ((i+j)%3===0) R(c,j<5?P.c2:P.c1,x+i,31+j);
        }
      }
      desenharLampada(c,x,17);
    }
    return imagem;
  }

  function animarOficina(c,t) {
    const {P,R,elipse,linha}=Pixel;
    // Roda dentada ao lado do painel do laboratório.
    const x=89,y=125;
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4+t*0.45;
      R(c,P.c3,x+10*Math.cos(a)-1,y+10*Math.sin(a)-1,3,3);
      if(i%2===0) linha(c,P.c2,x,y,x+8*Math.cos(a),y+8*Math.sin(a),2);
    }
    for(let i=0;i<36;i++) {
      const a=i*Math.PI/18;
      R(c,i<18?P.c2:P.c4,x+8*Math.cos(a)-1,y+8*Math.sin(a)-1,3,3);
    }
    elipse(c,P.c3,x,y,3);
    R(c,P.k,x-1,y-1,3,3);
    // Cristal de memória no suporte do segundo sensor.
    const ativo=postos[2].acertou;
    for(let j=-10;j<=10;j++) {
      const largura=Math.min(6,11-Math.abs(j));
      R(c,P.e2,156-largura,126+j,largura*2+1,1);
      R(c,ativo?P.e1:P.t2,157-largura,126+j,largura-1,1);
      R(c,ativo?P.e2:P.t1,157,126+j,largura-1,1);
    }
    R(c,P.br,154,121+Math.round(2*Math.sin(t*2)),1,4);
    R(c,P.c3,150,136,13,2);
  }
  // As bancadas partilham a mesma matriz do painel. O segundo posto aponta
  // para a direita e o terceiro para a esquerda, em direção ao cristal.
  function desenharPosto(c,p) {
    const { P, R, caixa, texto } = Pixel;
    const cor = p.acertou ? P.v1 : P.a1;
    const final = p===postos[2];
    if (p!==postos[0]) {
      const x = final ? 215 : 179;
      const y = final ? 104 : 56;
      const d = final ? -1 : 1;
      const alvoX = x+50*d;
      const alvoY = y+p.alvo;
      caixa(c,x-d*20-6,y-5,13,11,P.c1,P.c4);
      luz(c,[x-d*14,y],[x,y]);
      // O feixe real é ligado ao confirmar uma matriz alinhada.
      if(p.acertou) luz(c,[x,y],[alvoX,y+p.desvio]);
      R(c,P.t0,x-3,y-8,7,17);
      for(let i=0;i<4;i++) R(c,[P.e1,P.v1,P.a1,P.m2][p.fases[i]],x-2,y-7+i*4,5,3);
      caixa(c,alvoX+(final?-10:0),alvoY-6,11,13,P.k,P.c3);
      R(c,cor,alvoX+(final?-6:0),alvoY-3,7,7);
    }
    // O primeiro posto alimenta a barreira vermelha na parte superior esquerda.
    const cy = p===postos[0] ? 35 : p.y-17;
    caixa(c,p.x-7,cy-5,15,10,P.k,P.c3);
    R(c,p.acertou?P.v1:P.e1,p.x-4,cy-2,9,4);
    if(!p.acertou) texto(c,'E',p.x,cy-12,P.a1,'centro',1,P.k);
    for(const lado of [-1,1]) caixa(c,p.porta-5,p.y+lado*11-2,11,5,P.k,cor);
    if (!p.acertou) {
      R(c,P.r0,p.porta-2,p.y-9,5,19);
      R(c,P.r1,p.porta-1,p.y-9,3,19);
      R(c,P.h,p.porta,p.y-9,1,19);
    }
  }

  // A barra inferior indica o próximo objetivo sem tapar o mapa.
  function estado(c) {
    const p = perto();
    const frases = ['Cross the pulses. Find the first console.',
      'Follow the walkway to the upper bench.',
      'Go right and down to the crystal bench.',
      'Crystal online! Exit to the left.'];
    const frase = p && !p.acertou ? 'E  Build a metasurface' : frases[postos.filter(o=>o.acertou).length];
    Pixel.R(c,Pixel.P.k,0,166,320,14);
    Pixel.texto(c,frase,160,169,Pixel.P.p,'centro');
  }

  function luz(c, [x, y], [xf, yf]) {
    Pixel.linha(c, Pixel.P.v0, x, y, xf, yf, 5);
    Pixel.linha(c, Pixel.P.v1, x, y, xf, yf, 3);
    Pixel.linha(c, Pixel.P.br, x, y, xf, yf, 1);
  }

  function atualizarLasers() {
    for (const laser of LASERS) {
      const ciclo = laser.ligado + laser.pausa;
      const instante = (tempoLaser + laser.fase) % ciclo;
      laser.ativo = instante < laser.ligado;
      laser.aviso = ciclo - instante <= 0.4;
    }
  }
  function desenharLaser(c, laser) {
    const { x, y, l, a, ativo, aviso } = laser;
    const { P, R } = Pixel;
    const vertical = l < a;
    if (ativo) {
      R(c, P.r1, x, y, l, a);
      if (vertical) R(c, P.h, x + 1, y, 1, a);
      else R(c, P.h, x, y + 1, l, 1);
    } else if (aviso) {
      // Linha tracejada: ainda se pode passar.
      for (let i = 3; i < 20; i += 5) {
        R(c, P.a1, vertical ? x + 1 : x + i, vertical ? y + i : y + 1, 2, 2);
      }
    }
    // Dois emissores de cobre assinalam a passagem mesmo durante a pausa.
    for (const ponta of [0, 1]) {
      const cx = vertical ? x + 1 : x + ponta * (l - 1);
      const cy = vertical ? y + ponta * (a - 1) : y + 1;
      R(c, P.k, cx - 3, cy - 3, 7, 7);
      R(c, P.c2, cx - 2, cy - 2, 5, 5);
      R(c, P.c4, cx - 2, cy - 2, 5, 1);
      R(c, ativo ? P.r1 : aviso ? P.a1 : P.v1, cx - 1, cy - 1, 3, 3);
    }
  }

  Motor.nivel({
    id: 2, nome: '2 The Forest of Light', semana: '5',
    iniciar() {
      // Cada entrada começa com a primeira matriz incompleta.
      fundo = fundo || Arte.chao(PISOS,2);
      s = { ...INICIO, v:66, dir:'lado', lado:1 };
      amigo = { x:33, y:142, lado:-1 };
      bancada = null;
      tempoLaser = aviso = choques = 0;
      atualizarLasers();
      for (const p of postos) {
        p.fases = [...p.inicio];
        p.passo = p===postos[2] ? 200 : 250;
        p.apresentado = false;
        p.acertou = false;
        calcularFeixe(p);
      }
      Motor.falar([{quem:'Tristan',texto:'Dodge the red pulses. At the first console, press E to finish the phase staircase.'}]);
    },
    // Dicas do Tristan, do empurrão à resposta. O motor mostra-as a quem demora na mesma etapa, ou com H.
    etapa: () => postos.filter(p=>p.acertou).length + (bancada ? ' bancada' : ' caminho'),
    ajudas() {
      if (bancada===postos[0]) return ['Read the phases from left to right: 0, 90, 180... What comes next?',
        'Every step must be 90 degrees. After 180 comes 270.', 'Change the last pillar with Q or E until it says 270. Then press Space or Up.'];
      if (bancada===postos[1]) return ['Rising steps sent the beam right. This sensor is on the left.',
        'The phases must go down by 90 at each pillar: 270, 180, 90, 0.', 'Left and right choose a pillar, Q and E change it. Make 270, 180, 90, 0. Then Space or Up.'];
      if (bancada===postos[2]) return ['The beam bends too much and misses the crystal. What makes the angle smaller?',
        'The same phase over more distance bends the light less. Spread the pillars apart.', 'Press E until the spacing is 300 nm. Then press Space or Up.'];
      return [
        ['Each beam has its own rhythm. Watch it once, then cross.', 'One beam at a time: go when its lamps are green, and rest in the corners.', 'Follow the walkway up to the console at the top left. Stand next to it and press E.'],
        ['The next console is on the walkway to the right.', 'Go right along the top, then down. Stand next to the console and press E.'],
        ['The crystal bench is at the bottom right.', 'Go right to the end, then down, then left to the console. Press E.'],
        ['The crystal is on! Walk left from it, to the Exit.']
      ][postos.filter(p=>p.acertou).length];
    },
    atualizar(dt) {
      // A montagem pausa o movimento e o relógio dos obstáculos.
      aviso = Math.max(0,aviso-dt);
      if (bancada) return montar(bancada);
      if (Motor.premiu('Escape')) return Motor.mudar(Atrio);
      tempoLaser += dt;
      atualizarLasers();
      Motor.mover(s,dt,bate);
      for (const laser of LASERS) {
        if (laser.ativo && s.x+5>=laser.x && s.x-5<=laser.x+laser.l &&
            s.y+5>=laser.y && s.y-5<=laser.y+laser.a) {
          s.x = INICIO.x;
          s.y = INICIO.y;
          Motor.som('errado');
          // O Tristan explica o ritmo no primeiro choque e volta a ajudar ao quarto.
          if (++choques === 1) Motor.falar([{quem:'Tristan',texto:'Zapped! Back to the start. Cross one beam at a time, just after its lamps turn green.'}]);
          if (choques === 4) Motor.falar([{quem:'Tristan',texto:'Rest in the corners, where no beam reaches. Gold dots mean it is about to fire: wait.'}]);
          return;
        }
      }
      // Cada posto resolvido permanece ligado até ao fim do nível.
      const p = perto();
      if (p && !p.acertou && Motor.agir()) {
        bancada = p;
        cursor = p===postos[0]?3:0;
        aviso = 0;
        if (!p.apresentado) {
          p.apresentado = true;
          Motor.falar(conversas[postos.indexOf(p)]);
        }
      }
      // O motor regista a vitória e inicia a memória do Tristan.
      if (s.y>138 && s.x>=105 && s.x<116 && postos.every(p=>p.acertou)) Motor.concluir(2);
    },

    desenhar(c,t) {
      c.drawImage(fundo.f,0,0);
      Arte.vida(c,fundo,t,PISOS);
      decoracao = decoracao || montarOficina();
      c.drawImage(decoracao,0,0);
      animarOficina(c,t);
      for (const laser of LASERS) desenharLaser(c,laser);
      for (const p of postos) desenharPosto(c,p);
      Arte.placa(c,'Exit',112,125,Pixel.P.v1);
      Pixel.texto(c,'532 nm',267,26,Pixel.P.v1,'centro',1,Pixel.P.k);
      Arte.amigo(c,amigo,t);
      Arte.steve(c,s,t);
      Arte.barra(c,this.nome);
      estado(c);
      if (bancada) painel(c,bancada);
    }
  });
})();
