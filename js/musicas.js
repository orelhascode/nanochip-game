// MÚSICAS — originais, escritas para este jogo. Espírito: consolas dos anos 80 com samba e jazz elétrico dos anos 70. Nenhuma melodia é citada.
// Fio condutor: o motivo ré-lá-sol-si-lá. Serve em dórico (mistério) e em maior (final), porque só a terceira muda, e ele não a tem.
// Cada compasso: { ac: acorde, mel: 'nota/duração ...' em semicolcheias }. `volta` é o compasso onde o ciclo recomeça; sem ele, acaba.
window.Musicas = (() => {
  const c = (ac, mel, mais) => ({ ac, mel, ...mais });

  // 1. PENSAR — ré dórico, compasso de 7 (4 + 3): nunca assenta bem, como uma pergunta. Relógio, baixo com buracos, eco.
  const M1 = 'D4/3 A4/3 G4/2 B4/4 A4/6 r/10', M2 = 'r/4 F4/2 G4/2 A4/4 G4/2 D4/6 r/8';
  const pensar = {
    nome: 'Thinking', bpm: 100, passos: 28, volta: 0,
    base: { onda: .25, segunda: 'eco', baixo: [[0, 'R', 3], [6, 'Q', 2], [10, 'O', 2], [16, 'R', 2], [20, 'Q', 2], [26, 'A', 2]], piano: [[0, 10, .8], [19, 6, .5]], bateria: { tique: 'x.......x.......x.......x...', taque: '....x.......x.......x.......' } },
    compassos: [
      c('Dm7', M1), c('G9', M2), c('Dm7', 'D4/3 A4/3 G4/2 B4/4 C5/2 A4/6 r/8'), c('G9', 'r/4 B4/2 A4/2 F4/4 D4/8 r/8'),
      c('Fmaj7', 'C5/3 A4/3 G4/2 E4/4 F4/8 r/8'), c('Em7', 'r/4 B4/2 G4/2 E4/4 D4/8 r/8'), c('Bbmaj7', 'D5/3 C5/3 A4/2 F4/4 D4/8 r/8'), c('A7sus', 'E4/3 G4/3 A4/2 D5/4 E5/6 r/10'),
      c('Dm9', 'r/2 A4/2 C5/2 D5/2 E5/6 D5/2 C5/4 r/8'), c('G/B', 'B4/3 D5/3 G4/2 A4/4 B4/8 r/8'), c('Gm7/Bb', 'Bb4/3 D5/3 C5/2 Bb4/4 G4/8 r/8'), c('A7', 'A4/3 G4/3 E4/2 C#4/4 E4/4 r/2 G#4/1 A4/1 r/8'),       // o soluço: uma nota errada que se corrige logo
      c('Dm7', M1), c('G9', M2), c('Bbmaj7', 'D4/3 A4/3 G4/2 C5/4 A4/8 r/8'), c('Dm9', 'F4/4 E4/2 D4/10 r/12')
    ]
  };

  // 2. GRANDIOSO — samba-funk em ré dórico, com a subida bVI–bVII–I; no fim sobe um tom.
  const A1 = 'D5/3 A5/3 G5/2 B5/3 A5/5', A2 = 'r/2 F5/2 G5/2 A5/2 G5/3 D5/5', A3 = 'D5/3 A5/3 G5/2 B5/3 C6/5', A4 = 'r/2 B5/2 A5/2 G5/2 F5/3 D5/5', A5 = 'F5/3 D5/3 F5/2 A5/8', A6 = 'G5/3 E5/3 G5/2 Bb5/4 A5/2 G5/2';
  const cheio = { bombo: 'X..x..x.X..x..x.', caixa: '....X..o.o..X..o', prato: 'x.ox.ox.x.ox.ox.', metal: 'x.x.xx.x.x.xx.x.' }, quebra = { bombo: 'X..X..X.X.......', caixa: '........x.xxXxXX', estouro: 'x...............' };
  const terca = { segunda: 'terceira' }, alto = { segunda: 'terceira', sobe: 2 };
  const grandioso = {
    nome: 'The Machine Awakes', bpm: 138, passos: 16, volta: 4, balanco: .08,
    base: { onda: .5, segunda: 'eco', baixo: [[0, 'R', 3], [3, 'Q', 1], [4, 'Q', 3], [7, 'O', 1], [8, 'R', 3], [11, 'Q', 1], [12, 'S', 2], [14, 'A', 2]], piano: [[2, 1, .8], [5, 2, .9], [10, 1, .8], [13, 2, .9]], bateria: cheio },
    compassos: [
      c('Bbmaj7', 'D5/6 F5/2 D5/8', { bateria: { bombo: 'X.....X.........', estouro: 'x...............' }, ...terca }), c('C', 'E5/6 G5/2 E5/8', { bateria: { bombo: 'X.....X.........' }, ...terca }), c('Dm7', 'D5/3 A5/3 G5/2 B5/8', { bateria: { bombo: 'X..X..X.X.......', prato: 'x.x.x.x.x.x.x.x.' } }), c('Dm7', 'A5/12 r/4', { bateria: quebra }),
      c('Dm7', A1), c('G9', A2), c('Dm7', A3), c('G9', A4), c('Bbmaj7', A5), c('C7', A6), c('Dm7', 'A5/6 r/2 F5/2 G5/2 A5/2 C6/2'), c('Dm7', 'D6/10 r/6', { bateria: quebra }),
      c('Dm7', A1, terca), c('G9', A2, terca), c('Dm7', A3, terca), c('G9', A4, terca), c('Bbmaj7', 'F5/3 D5/3 F5/2 D6/8', terca), c('C', 'E5/3 G5/3 C6/2 E6/8', terca), c('D', 'D6/3 A5/3 F#5/2 D6/8', terca), c('D', 'r/8 A4/2 Bb4/2 C5/2 D5/2', { bateria: quebra }),
      c('Gm7', 'F5/6 D5/2 Bb4/2 D5/2 F5/4'), c('C7', 'E5/6 G5/2 Bb5/2 A5/2 G5/4'), c('Fmaj7', 'A5/6 E5/2 C5/2 E5/2 A5/4'), c('Bbmaj7', 'A5/3 F5/3 D5/2 F5/8'), c('Em7b5', 'G5/6 E5/2 D5/2 E5/2 G5/4'), c('A7', 'C#5/3 E5/3 G5/2 A5/8'), c('Dm7', 'D5/2 r/1 D5/1 A5/2 r/2 C6/2 A5/2 F5/4'), c('B7', 'F#5/2 A5/2 F#5/2 D#5/2 B4/4 r/4', { bateria: quebra }),
      c('Dm7', A1, alto), c('G9', A2, alto), c('Dm7', A3, alto), c('G9', A4, alto), c('Bbmaj7', A5, alto), c('C7', A6, alto), c('Bbmaj7', 'D6/3 A5/3 F5/2 D5/8', terca), c('A7', 'E5/2 G5/2 A5/2 C#6/2 E6/4 r/4', { bateria: quebra })
    ]
  };

  // 3. FINAL — o motivo em ré maior. Introdução lenta, samba leve AABA com o baixo a descer, e uma piada no fim.
  const F1 = 'D5/3 A5/3 G5/2 B5/3 A5/5', F2 = 'r/2 E5/2 A5/2 B5/2 A5/3 E5/5', F3 = 'D5/3 F#5/3 A5/2 B5/3 A5/5', F4 = 'r/2 F#5/2 A5/2 F#5/2 D5/8', F5 = 'G5/3 B5/3 A5/2 G5/3 D5/5', F6 = 'A5/3 F#5/3 E5/2 C#5/8';
  const leve = { bombo: 'x.....o.x.....o.', prato: 'xoxxoxxoxoxxoxxo', metal: '..o..o....o..o..', caixa: '....o.......o...' }, nada = { bateria: {} }, lento = { bateria: {}, baixo: [[0, 'R', 14]], piano: [[0, 14, 1]], segunda: 'eco', onda: .25 };
  const final = {
    nome: 'Saturday', bpm: 118, passos: 16, balanco: .1,
    base: { onda: .5, segunda: 'terceira', baixo: [[0, 'R', 3], [3, 'Q', 1], [4, 'Q', 3], [8, 'R', 3], [11, 'Q', 1], [12, 'Q', 2], [14, 'O', 2]], piano: [[0, 2, .7], [3, 2, .8], [6, 1, .7], [10, 2, .8], [13, 1, .7]], bateria: leve },
    compassos: [
      c('Gmaj7', 'D4/8 A4/8', lento), c('Gm6', 'G4/8 Bb4/8', lento), c('D/A', 'A4/12 r/4', lento), c('A7sus', 'r/8 A4/2 B4/2 D5/4', lento),
      c('Dmaj9', F1), c('A/C#', F2), c('Bm7', F3), c('D/A', F4), c('G6', F5), c('F#m7', F6), c('Em7', 'E5/3 G5/3 F#5/2 E5/2 D5/2 B4/4'), c('A7', 'C#5/3 E5/3 G5/2 F#5/2 E5/6'),
      c('Dmaj9', F1), c('A/C#', F2), c('Bm7', F3), c('D/A', F4), c('G6', F5), c('F#m7', F6), c('A7sus', 'E5/3 G5/3 B5/2 A5/8'), c('D6', 'D6/3 A5/3 F#5/2 D5/8'),
      c('Gmaj7', 'B5/6 A5/2 G5/2 F#5/2 D5/4'), c('Gm6', 'Bb5/6 A5/2 G5/2 E5/2 D5/4'), c('F#m7', 'A5/6 F#5/2 E5/2 F#5/2 C#5/4'), c('B7', 'D#5/3 F#5/3 A5/2 B5/8'), c('Em7', 'G5/6 F#5/2 E5/2 G5/2 B5/4'), c('C9', 'Bb5/6 G5/2 E5/2 G5/2 C6/4'), c('D/F#', 'A5/3 F#5/3 D5/2 F#5/8'), c('A7sus', 'G5/3 E5/3 D5/2 E5/8'),
      c('Dmaj9', F1), c('A/C#', F2), c('Bm7', F3), c('D/A', F4), c('G6', F5), c('F#m7', F6), c('Em7', 'E5/3 G5/3 B5/2 D6/8'), c('A7', 'C#6/3 A5/3 G5/2 E5/8', { bateria: quebra }),
      c('Bbmaj7', 'D5/3 A5/3 G5/2 C6/3 A5/5', { bateria: cheio }), c('C69', 'E5/3 A5/3 G5/2 C6/3 D6/5', { bateria: cheio }), c('D', 'D6/3 A5/3 F#5/2 D5/4 r/4', { bateria: quebra }),
      c('D', 'D4/3 A4/3 G4/2 r/8', { ...nada, baixo: [], piano: [], segunda: null, onda: .125 }), c('D', 'B4/3 G#4/1 A4/4 r/8', { ...nada, baixo: [], piano: [], segunda: null, onda: .125 }),                                                   // fica sozinho, engana-se, corrige-se
      c('D69', 'D5/16', { baixo: [[0, 'R', 15]], piano: [[0, 15, 1]], bateria: { bombo: 'X...............', estouro: 'x...............' } })
    ]
  };

  // MÁQUINA DO TRISTAN — a canção do casamento, só com melodia, piano e um baixo leve. É o tema do final, ouvido cedo demais para se perceber porquê.
  const jukebox = { ...final, nome: 'Saturday (jukebox)', bpm: 104, volta: 0, compassos: final.compassos.slice(4, 20).map(x => ({ ...x, bateria: { taque: '....x.......x...' } })), base: { ...final.base, onda: .25, segunda: null, baixo: [[0, 'R', 3], [8, 'Q', 3]] } };
  // Versão da cutscene do final: introdução, a primeira parte e o fecho (37 s).
  const fecho = { ...final, nome: 'Saturday (ending)', compassos: [...final.compassos.slice(0, 12), ...final.compassos.slice(-6)] };
  // O mesmo `fecho` em três partes, porque as falas esperam por Enter: as duas primeiras repetem-se.
  const parte = (nome, a, b, volta) => ({ ...final, nome, volta, compassos: fecho.compassos.slice(a, b) });
  const fechoEspera = parte('Saturday (waiting)', 0, 4, 0), fechoFesta = parte('Saturday (wedding)', 4, 12, 0), fechoFim = parte('Saturday (last chord)', 12, 18);

  // FESTA — a tela inicial, em sol maior: rápida, saltitante e aberta, como um cartaz de feira. A última volta sobe um tom.
  const S1 = 'G4/2 B4/2 D5/2 G5/4 E5/2 D5/4', S2 = 'r/2 E5/2 G#4/2 B4/2 E5/4 D5/4', S3 = 'C5/2 E5/2 A5/4 G5/2 E5/2 C5/4', S4 = 'r/2 D5/2 F#5/2 A5/2 F#5/4 D5/4', S5 = 'B5/3 A5/3 G5/2 D5/4 B4/4', S6 = 'C5/2 E5/2 G5/4 A5/2 G5/2 E5/4', S7 = 'F#5/2 A5/2 C6/2 A5/2 B5/4 A5/4', S8 = 'G5/4 D5/2 B4/2 G5/4 r/4';
  const festa = {
    nome: 'Step Right Up', bpm: 144, passos: 16, volta: 2, balanco: .1,
    base: { onda: .5, segunda: 'eco', baixo: [[0, 'R', 2], [4, 'Q', 2], [8, 'O', 2], [12, 'Q', 2], [14, 'A', 2]], piano: [[2, 1, .8], [6, 1, .9], [10, 1, .8], [14, 1, .9]], bateria: { bombo: 'X...o...X..x....', caixa: '....X.......X..o', prato: 'x.xox.xox.xox.xo', metal: '..x...x...x...x.' } },
    compassos: [
      c('G', 'G4/2 r/2 B4/2 r/2 D5/2 r/2 G5/2 r/2', { bateria: { bombo: 'X...X...X...X...' }, segunda: null }), c('D7', 'A5/2 F#5/2 D5/2 F#5/2 A5/4 r/4', { bateria: quebra }),
      c('G69', S1), c('E7', S2), c('Am7', S3), c('D7', S4), c('G/B', S5), c('C6', S6), c('A9', 'C#5/3 E5/3 G5/2 A5/4 G5/4'), c('D7', 'F#5/2 A5/2 C6/2 A5/2 F#5/4 r/4', { bateria: quebra }),
      c('G69', S1, terca), c('E7', S2, terca), c('Am7', S3, terca), c('D7', S4, terca), c('G/B', S5, terca), c('C6', S6, terca), c('D7', S7, terca), c('G', S8, terca),
      c('Cmaj7', 'E5/6 D5/2 C5/2 D5/2 E5/4'), c('Cm6', 'Eb5/6 D5/2 C5/2 D5/2 Eb5/4'), c('Bm7', 'D5/6 F#5/2 A5/4 F#5/4'), c('E7', 'G#5/3 E5/3 B4/2 D5/4 E5/4'), c('Am7', 'C5/6 E5/2 G5/2 A5/2 G5/4'), c('A9', 'C#5/3 E5/3 G5/2 B5/4 A5/4'), c('D7sus', 'G5/3 A5/3 D5/2 A5/8'), c('E7', 'E5/2 F#5/2 G#5/2 B5/2 D6/4 r/4', { bateria: quebra }),
      c('G69', S1, alto), c('E7', S2, alto), c('Am7', S3, alto), c('D7', S4, alto), c('G/B', S5, alto), c('C6', S6, alto), c('D7', S7, alto), c('D7', 'A5/4 F#5/2 D5/2 A5/4 r/4', { bateria: quebra })
    ]
  };
  return { pensar, grandioso, final, jukebox, fecho, fechoEspera, fechoFesta, fechoFim, festa };
})();
