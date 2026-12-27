// CASA DO TRISTAN — missão secundária e opcional de spintrónica (semana 3): "The broken jukebox".
// Primeiro o disco (vórtice), depois a pista (skyrmion). Guião e fontes: memoria/HISTORIA.md. Física: Fisica.skyrmion e Fisica.DISCOS
window.Casa = (() => {
  const { P, R, caixa, linha, elipse, poli, trama, texto, roda, tela } = Pixel, { brilho } = Cenarios;
  // Direção do spin no plano → cor, como nos slides (roda de cores). As setas dizem o mesmo sem cor.
  const RODA = [P.r1, P.c3, P.a1, P.v1, P.t2, P.e1, P.n5, P.m2], cor = a => RODA[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];
  function seta(c, x, y, a, l, k = P.br) { const dx = Math.cos(a) * l, dy = Math.sin(a) * l; linha(c, k, x - dx, y - dy, x + dx, y + dy); for (const s of [-1, 1]) linha(c, k, x + dx, y + dy, x + dx - Math.cos(a + s * .75) * 3, y + dy - Math.sin(a + s * .75) * 3); }

  // O que não mexe desenha-se uma vez e guarda-se.
  const feitos = {}; function guarda(c, nome, x, y, l, a, fazer) { if (!feitos[nome]) { const [f, d] = tela(l, a); fazer(d); feitos[nome] = f; } c.drawImage(feitos[nome], Math.round(x), Math.round(y)); }
  const skyrmion = (c, x, y, r, setas) => guarda(c, `s${r}${!!setas}`, x - r - 2, y - r - 2, r * 2 + 5, r * 2 + 5, d => fazSkyrmion(d, r + 2, r + 2, r, setas));
  const disco = (c, x, y, r, v) => guarda(c, `d${r}${v}`, x - r - 3, y - r - 3, r * 2 + 7, r * 2 + 7, d => fazDisco(d, r + 3, r + 3, r, v));
  // Skyrmion de Néel: centro para baixo (escuro), fora para cima (claro), e no anel os spins apontam para fora.
  function fazSkyrmion(c, x, y, r, setas) {
    for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j) / r; if (d <= 1) R(c, d < .42 ? P.n0 : cor(Math.atan2(j, i)), x + i, y + j); }
    if (setas) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; seta(c, x + Math.cos(a) * r * .71, y + Math.sin(a) * r * .71, a, r * .16, P.k); } R(c, P.br, x - 1, y - 1, 2, 2);
  }
  function fazDisco(c, x, y, r, vortice) {
    elipse(c, P.k, x, y, r + 2); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r) R(c, vortice ? cor(Math.atan2(j, i) + Math.PI / 2) : RODA[0], x + i, y + j);
    if (r < 10) return; const p = r > 30 ? 13 : 8;
    for (let j = -r + 5; j <= r - 5; j += p) for (let i = -r + 5; i <= r - 5; i += p) { const d = Math.hypot(i, j); if (d < r - 4 && (!vortice || d > 6)) seta(c, x + i, y + j, vortice ? Math.atan2(j, i) + Math.PI / 2 : 0, p * .32, P.k); }
    if (vortice) { elipse(c, P.k, x, y, 4); elipse(c, P.br, x, y, 3); }                        // o núcleo aponta para fora do plano
  }
  function pista(c, x, y, l, a) { caixa(c, x - 3, y - 3, l + 6, a + 6, P.c2); R(c, P.c4, x - 2, y - 2, l + 4, 1); R(c, P.k, x - 1, y - 1, l + 2, a + 2); R(c, P.n3, x, y, l, a); for (let j = 3; j < a; j += 6) for (let i = 3 + (j % 12 ? 3 : 0); i < l; i += 6) R(c, P.n4, x + i, y + j); }

  // A máquina de música: latão, corneta e o disco magnético à vista. (x, y) é o canto de cima.
  function maquina(c, x, y, toca, t) {
    poli(c, P.k, [[x + 58, y + 8], [x + 86, y - 20], [x + 98, y + 6], [x + 62, y + 18]]); poli(c, P.c3, [[x + 60, y + 9], [x + 85, y - 17], [x + 95, y + 4], [x + 62, y + 16]]); elipse(c, P.k, x + 92, y - 7, 6, 15); elipse(c, P.c4, x + 92, y - 7, 5, 14); elipse(c, P.c0, x + 92, y - 7, 3, 11);     // corneta
    elipse(c, P.k, x + 34, y + 26, 36, 28); R(c, P.k, x - 2, y + 26, 72, 56); elipse(c, P.c1, x + 34, y + 26, 34, 26); R(c, P.c1, x, y + 26, 68, 54); elipse(c, P.c2, x + 34, y + 28, 30, 22); R(c, P.c2, x + 4, y + 28, 60, 48);
    for (const u of [2, 63]) { R(c, P.c4, x + u, y + 26, 3, 50); R(c, toca ? P.a1 : P.c0, x + u + 1, y + 30, 1, 42); }
    elipse(c, P.k, x + 34, y + 28, 20); elipse(c, P.n0, x + 34, y + 28, 18); disco(c, x + 34, y + 28, 14, toca); roda(c, x + 12, y + 66, 7, 8, toca ? t : 0); roda(c, x + 56, y + 66, 7, 8, toca ? -t : 0);
    caixa(c, x + 21, y + 56, 26, 16, P.n0, P.c4); [1, toca ? 0 : 0, toca ? 1 : 2].forEach((b, i) => texto(c, b === 2 ? '?' : String(b), x + 24 + i * 7, y + 61, b === 2 ? P.r1 : toca ? P.v1 : P.p)); R(c, P.k, x - 4, y + 80, 76, 5); R(c, P.c3, x - 3, y + 80, 74, 3);
  }
  // A sala: um nanotubo de carbono por dentro.
  function fundoSala(c, toca) {
    R(c, '#1a1c30', 0, 0, 320, 180); for (let j = 0; j < 11; j++) for (let i = 0; i < 18; i++) { const x = i * 20 + (j % 2) * 10 - 10, y = 14 + j * 12; for (const [a, b, u, e] of [[0, 0, 10, -5], [10, -5, 20, 0], [0, 0, 0, 7]]) linha(c, '#343a5c', x + a, y + b, x + u, y + e); R(c, '#6a7196', x - 1, y - 1, 3, 3); }
    brilho(c, P.a1, 58, 58, 74, 56); brilho(c, toca ? P.m2 : P.c3, 168, 84, 96, 60);
    poli(c, P.k, [[0, 16], [46, 16], [18, 36], [0, 70]]); poli(c, P.k, [[320, 16], [274, 16], [302, 36], [320, 70]]);                                             // a curva do tubo
    R(c, P.k, 0, 128, 320, 52); R(c, '#2c2f4e', 0, 129, 320, 51); for (let y = 134; y < 180; y += 8) for (let x = (y >> 3) % 2 * 8; x < 320; x += 16) R(c, '#3a3f66', x, y, 9, 1); R(c, P.c2, 0, 129, 320, 2);
    for (let g = 0; g < 2; g++) { const y = 34 + g * 17; for (let i = 0; i < 4; i++) linha(c, P.p, 26 + i * 6, y, 25 + i * 6, y + 11); linha(c, P.p, 22, y + 9, 48, y + 2); }                                     // os dez riscos
    R(c, P.k, 71, 17, 2, 14); poli(c, P.c3, [[66, 37], [69, 31], [75, 31], [78, 37]]); R(c, P.a1, 69, 37, 6, 3);                                                 // candeeiro
    for (const x of [12, 92]) { R(c, P.k, x - 1, 76, 6, 54); R(c, P.c1, x, 77, 4, 52); R(c, P.c3, x, 77, 1, 52); }                                                       // cama de rede entre dois postes
    poli(c, P.k, [[15, 84], [28, 101], [52, 107], [78, 101], [93, 84], [80, 109], [52, 116], [26, 109]]); poli(c, '#7a3148', [[17, 87], [29, 102], [52, 108], [77, 102], [91, 87], [79, 107], [52, 114], [27, 107]]); for (let i = 0; i < 6; i++) R(c, P.p, 32 + i * 7, 103 + (i > 0 && i < 5 ? 3 : 0), 2, 4); elipse(c, P.p, 30, 98, 6, 3);
    caixa(c, 100, 104, 18, 25, P.c1); R(c, P.c3, 101, 105, 16, 1); caixa(c, 104, 96, 8, 8, P.p); R(c, P.k, 112, 98, 2, 4); R(c, '#3a1a0c', 105, 97, 6, 2);                        // caneca de café
    poli(c, P.a1, [[4, 156], [10, 150], [10, 162]]); texto(c, 'EXIT', 13, 153, P.a1);
  }
  function sala(c, toca, t) {
    guarda(c, 'sala' + toca, 0, 0, 320, 180, d => fundoSala(d, toca));
    maquina(c, 128, 46, toca, t);
    pista(c, 214, 92, 88, 18); [[232, 1], [258, 0], [284, toca ? 1 : 2]].forEach(([x, b]) => { if (b === 1) skyrmion(c, x, 101, 7); else { elipse(c, b === 2 ? P.a1 : P.n5, x, 101, 7); elipse(c, P.n2, x, 101, 6); if (b === 2) texto(c, '?', x - 2, 98, P.a1); } texto(c, b === 2 ? '' : String(b), x, 78, toca ? P.v1 : P.p, 'centro'); });
    for (const x of [220, 294]) { R(c, P.k, x, 113, 6, 17); R(c, P.c2, x + 1, 113, 4, 16); }
    if (toca) for (const [x, y, k] of [[236, 54, P.m2], [250, 46, P.a1], [262, 60, P.e1], [278, 50, P.m2]]) { const d = Math.round(Math.sin(t * 4 + x) * 2); elipse(c, k, x, y + d, 3, 2); R(c, k, x + 2, y - 8 + d, 1, 8); R(c, k, x + 3, y - 8 + d, 3, 2); }
    Arte.barra(c, "TRISTAN'S HOUSE");
  }

  // O ecrã da máquina, em grande: disco à esquerda, pista ao fundo. Escala do disco: 1 pixel = 2 nm.
  function passo1(c, d) {
    const E = Fisica.DISCOS[d], v = E.vortice < E.dominio, certo = d === 200, r = d / 4, X = 82, Y = 78; R(c, P.n0, 0, 0, 320, 180); caixa(c, 6, 20, 308, 142, P.n1, P.c3); guarda(c, 'trama', 8, 22, 304, 138, q => trama(q, P.n0, 0, 0, 304, 138));
    if (!v) for (let i = 1; i < 4; i++) for (const s of [-1, 1]) { const l = r + 8 + i * 12, a = 7 + i * 7; for (let k = 0; k < 26; k++) { const g = Math.PI * k / 26; if (k % 3) R(c, P.r1, X + Math.cos(g) * l, Y + s * Math.sin(g) * a, 2, 1); } }        // o campo que escapa
    disco(c, X, Y, r, v); R(c, P.br, X - r, 138, r * 2, 1); for (const s of [-1, 1]) R(c, P.br, X + s * r - (s > 0 ? 1 : 0), 136, 1, 5); texto(c, d + ' nm', X, 144, P.br, 'centro');
    texto(c, 'ENERGY OF THE DISK', 170, 26, P.c4); for (const [n, e, y, k] of [['One domain', E.dominio, 38, !v], ['Vortex', E.vortice, 49, v]]) { texto(c, n, 170, y, k ? P.br : P.n5); texto(c, e.toFixed(2) + ' aJ', 296, y, k ? P.br : P.n5, 'dir'); if (k) texto(c, '▸', 163, y, P.a1); }
    texto(c, 'Lower energy wins.', 170, 62, P.p);
    [50, 100, 200].forEach((n, i) => { const x = 170 + i * 45, s = n === d; caixa(c, x, 75, 41, 14, s ? P.c2 : P.n2, s ? P.a1 : P.n4); texto(c, n + (n < 100 ? ' nm' : ''), x + 21, 79, s ? P.br : P.n5, 'centro'); });
    texto(c, 'Stray field:', 170, 96, P.p); texto(c, v ? 'almost none' : 'leaks out!', 243, 96, v ? P.v1 : P.r1); texto(c, certo ? 'The bit is safe.' : v ? 'Only 3% apart: it may flip.' : 'It crushes the bit.', certo || !v ? 170 : 150, 107, certo ? P.v1 : v ? P.a1 : P.r1);
    pista(c, 164, 121, 136, 26); if (v) skyrmion(c, 232, 134, 11, true); else { for (let k = 0; k < 5; k++) elipse(c, cor(k * 1.3), 226 + k * 4 - (k % 2) * 6, 134 + (k % 3) * 4 - 4, 3, 2); linha(c, P.r1, 222, 125, 242, 143, 2); linha(c, P.r1, 242, 125, 222, 143, 2); }
    Arte.placa(c, 'Q size    E fit the disk', 160, 171, P.a1); Arte.barra(c, '1/2  The disk');
  }
  // A pista do desafio dos slides: 1024 × 192 nm, 1 pixel = 4 nm. Zona: x de 150 a 250 nm.
  // `p` é a posição do skyrmion; `rasto` os pontos por onde passou.
  function passo2(c, J, ns, p, rasto) {
    const X0 = 32, Y0 = 78, px = x => X0 + (x + 512) / 4, py = y => Y0 + 24 - y / 4, R0 = 5;
    R(c, P.n0, 0, 0, 320, 180); caixa(c, 6, 20, 308, 142, P.n1, P.c3); guarda(c, 'trama', 8, 22, 304, 138, q => trama(q, P.n0, 0, 0, 304, 138)); guarda(c, 'pista', 0, 0, 320, 180, d => { pista(d, X0, Y0, 256, 48); trama(d, P.v1, px(150), Y0, 25, 48); });
    for (const x of [px(150), px(250)]) R(c, P.v1, x, Y0 - 3, 1, 54); texto(c, 'READ', px(200), Y0 + 54, P.v1, 'centro');
    for (const [x, y, b] of rasto) R(c, b ? P.c3 : P.a1, px(x), py(y), 2, 1);
    elipse(c, P.n5, px(-400), py(0), R0); elipse(c, P.n3, px(-400), py(0), R0 - 1);
    if (p.vivo) skyrmion(c, px(p.x), py(p.y) - 1, R0); else for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; R(c, cor(a), px(p.x) + Math.cos(a) * 8, py(p.y) - 4 + Math.sin(a) * 6, 2, 2); }
    texto(c, 'CURRENT', 14, 27, P.c4); [1, 2, 3].forEach((n, i) => { const s = n === J; caixa(c, 14 + i * 19, 38, 16, 14, s ? P.c2 : P.n2, s ? P.a1 : P.n4); texto(c, String(n), 22 + i * 19, 42, s ? P.br : P.n5, 'centro'); }); texto(c, '×10', 14, 60, P.p); texto(c, '12', 32, 56, P.p); texto(c, 'A/m²', 48, 60, P.p);
    texto(c, 'SPEED', 100, 27, P.c4); texto(c, p.v ? Math.round(p.v) + ' m/s' : '0 m/s', 100, 40, P.br); texto(c, !p.vivo ? 'destroyed!' : !p.v ? (ns ? 'stopped' : 'ready') : p.borda ? 'dragging on the edge' : 'free, but it veers', 100, 57, p.vivo ? P.c3 : P.r1);
    elipse(c, P.k, 278, 47, 24); elipse(c, P.c3, 278, 47, 23); elipse(c, P.n3, 278, 47, 21); if (p.vivo) skyrmion(c, 278, 47, 16, true);                                                        // lupa
    caixa(c, 32, 144, 200, 11, P.k, P.c3); R(c, P.a1, 34, 146, 196 * ns / MAX, 7); texto(c, ns.toFixed(1) + ' ns', 240, 146, P.a1); Arte.placa(c, 'Q current    hold E to push', 160, 171, P.a1); Arte.barra(c, '2/2  The track');
  }

  const MAX = 18, RITMO = 4;                                                                  // impulso máximo (ns, regra do jogo) e ns de física por segundo de jogo
  const rastoAte = (J, n) => { const r = []; for (let q = 0; q <= n; q += .32) { const p = Fisica.skyrmion(J, q); r.push([p.x, p.y, p.borda]); } return r; };
  const QUADROS = [
    ['1. A casa por dentro', (c, t) => { sala(c, false, t); Arte.amigo(c, { x: 214, y: 158, lado: -1 }, 0); Arte.steve(c, { x: 176, y: 160, dir: 'cima' }, 0); Arte.placa(c, 'E  Look at the jukebox', 160, 172, P.a1); }],
    ['2. O disco de 50 nm: um domínio, o campo escapa', c => passo1(c, 50)],
    ['3. O disco de 200 nm: um vórtice, a pista fica livre', c => passo1(c, 200)],
    ['4. A pista: o skyrmion desvia-se, bate na borda e abranda', c => passo2(c, 2, 9.6, Fisica.skyrmion(2, 9.6), rastoAte(2, 9.6))],
    ['5. 1 0 1: a máquina toca', (c, t) => { sala(c, true, t); Arte.placa(c, '"Saturday. Do not forget the rings."', 160, 27, P.m2); Arte.amigo(c, { x: 214, y: 158, lado: -1 }, 0); Arte.dialogo(c, { quem: 'Tristan', texto: 'Nice voice. Very serious. No idea who that is.' }, 99); }]
  ];

  // ---------- O jogo ----------
  const H = Tristan.historia, f = (quem, texto) => ({ quem, texto }), INICIO = { x: -400, y: 0, v: 0, borda: false, vivo: true };
  let onde, s, d, J, ns, p, rasto, fase, explicou = false, voz = 0;                             // onde: 'sala', 'disco' ou 'pista'
  const nova = () => { ns = 0; p = { ...INICIO }; rasto = []; fase = 'pronto'; };
  const SITIOS = [
    { x: 40, nome: 'Look at the scratches', falas: () => [f('Stivardo', 'Ten scratches on the wall?'), f('Tristan', H.lembra ? 'One per year. I kept counting, long after I forgot what for.' : 'They came with the house. Funny thing: they look like my handwriting.')] },
    { x: 108, nome: 'Look at the coffee', falas: () => [f('Tristan', H.lembra ? 'I made it that night. Five minutes, I told her.' : 'It was already here when I was born. I never dared to drink it.')] },
    { x: 164, nome: 'Look at the jukebox', falas: null }
  ];
  const sitio = () => SITIOS.filter(k => Math.abs(k.x - s.x) < 24 && s.y < 160)[0];
  function maquinaDeMusica() {
    if (H.jukebox) return toca();
    if (explicou) return void (onde = 'disco');
    explicou = true;
    Motor.falar([f('Tristan', 'A track of skyrmions: tiny knots of spin. A knot is a one, a gap is a zero. The last one is missing.'),
      f('Tristan', 'And the magnet beside it leaks. Its field crushes every knot I make. Find a disk that keeps its field inside.')], () => { onde = 'disco'; });
  }
  function toca() {
    onde = 'sala'; voz = 1e9;
    Motor.falar(H.lembra ? [f('Tristan', 'That is my voice. I recorded it so I would not forget. And then I forgot.'), f('Stivardo', 'Now you remember. Coraggio.')]
      : [f('Tristan', 'Nice voice. Very serious. No idea who that is.'), f('Stivardo', 'Boh. Somebody who is late for something.')], () => { voz = 3; });
  }
  function disca() {
    Motor.som(d === 200 ? 'certo' : 'errado');
    if (d === 50) Motor.falar([f('Tristan', 'One domain: every spin in line, like soldiers. So the field has to go around outside. Poor knot.')]);
    else if (d === 100) Motor.falar([f('Tristan', 'The vortex wins, but only by three percent. One bump and it flips. Go bigger.')]);
    else Motor.falar([f('Tristan', 'A vortex! The spins chase their own tail, and the field closes on itself. Bravissimo.'), f('Tristan', 'Now push the knot into the green zone. One pulse of current. Careful: it never goes straight.')], () => { onde = 'pista'; nova(); });
  }
  function acaba() {                                                                          // a corrente parou: a borda empurra-o um pouco para trás (slide 27)
    if (p.borda && p.vivo) p = { ...p, x: p.x - 12, y: p.y + 38 }; p = { ...p, v: 0 }; fase = 'fim'; window.Som?.corta(); Motor.som(!p.vivo ? 'estoura' : p.x >= 150 && p.x <= 250 ? 'vitoria' : 'errado');
    if (!p.vivo) Motor.falar([f('Tristan', 'Pop! Too much current: it hit the edge and came undone. Even a knot has limits.')], nova);
    else if (p.x >= 150 && p.x <= 250) { H.jukebox = true; Motor.falar([f('Tristan', 'One, zero, one! It reads! Listen...')], toca); }
    else if (p.x > 250) Motor.falar([f('Tristan', 'Too far, it slid past the reader. A shorter pulse.')], nova);
    else if (ns >= MAX) Motor.falar([f('Tristan', 'Eighteen nanoseconds, and the wire is boiling. It is too slow. Push harder.')], nova);
    else Motor.falar([f('Tristan', p.borda ? 'Too short. On the edge it only crawls: 31 metres per second, not 87. Give it longer.' : 'Too short. Hold the current longer.')], nova);
  }
  return {
    QUADROS,
    get musica() { return onde === 'sala' && H.jukebox ? 'jukebox' : 'pensar'; },                     // arranjada, a máquina toca a canção dele
    get camadas() { return onde === 'sala' && !H.jukebox ? { melodia: false, eco: false } : undefined; },
    get falaEmCima() { return onde === 'sala' && voz <= 0; },
    iniciar() { onde = 'sala'; s = { x: 34, y: 158, v: 66, dir: 'lado', lado: 1 }; d = 50; J = 1; voz = 0; nova(); },
    dica: () => onde === 'disco' ? 'The disk picks the state with less energy. In a vortex the field closes inside the disk.'
      : onde === 'pista' ? 'Current 2: free for 3.5 ns, then the edge slows it to 31 m/s. It starts at -400 nm; the zone is 150 to 250 nm.'
      : 'The jukebox is in the middle of the room. You can leave whenever you want: walk to the left.',
    atualizar(dt) {
      voz -= dt;
      if (onde === 'sala') {
        if (Motor.premiu('Escape') || s.x < 9) { Motor.som('sai'); return Atrio.vir(38, 163); }
        Motor.mover(s, dt, (x, y) => x < 6 || x > 312 || y < 140 || y > 176);
        const k = sitio(); if (k && Motor.agir()) Motor.som('confirma'), k.falas ? Motor.falar(k.falas()) : maquinaDeMusica();
        return;
      }
      if (Motor.premiu('Escape')) { onde = 'sala'; return; }
      if (onde === 'disco') { if (Motor.premiu('KeyQ')) Motor.som('muda'), d = { 50: 100, 100: 200, 200: 50 }[d]; if (Motor.agir()) disca(); return; }
      if (fase === 'pronto') { if (Motor.premiu('KeyQ')) { J = J % 3 + 1; Motor.som('muda'); } if (Motor.agir()) { fase = 'empurra'; Motor.som('empurra'); } return; }
      if (fase !== 'empurra') return;
      ns = Math.min(MAX, ns + dt * RITMO); p = Fisica.skyrmion(J, ns); rasto = rastoAte(J, ns);
      if (!Motor.segura('KeyE', 'Space') || ns >= MAX || !p.vivo) acaba();
    },
    desenhar(c, t) {
      if (onde === 'disco') return passo1(c, d); if (onde === 'pista') return passo2(c, J, ns, p, rasto);
      const TR = { x: 214, y: 156, lado: -1 }; sala(c, H.jukebox, t); [[s, Arte.steve], [TR, Arte.amigo]].sort((a, z) => a[0].y - z[0].y).forEach(([q, g]) => g(c, q, t));
      if (voz > 0) Arte.placa(c, '"Saturday. Do not forget the rings."', 160, 27, P.m2);
      const k = sitio(); if (k && !Motor.aFalar) Arte.placa(c, `E  ${H.jukebox && !k.falas ? 'Play it again' : k.nome}`, 160, 172, P.a1);
    },
    get estado() { return { onde, s, d, J, ns, p, fase }; }
  };
})();
