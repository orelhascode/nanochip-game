// MOTOR — entrada, cenas, diálogo e ciclo do jogo. Sem física e sem arte de níveis.
// Um nível regista-se com Motor.nivel({ id, nome, semana, iniciar, atualizar, desenhar, etapa, ajudas }).
window.Motor = (() => {
  const L = 320, A = 180;                       // ecrã de pixels verdadeiros; o CSS amplia sem esbater
  const tela = document.getElementById('jogo'), ctx = tela.getContext('2d');
  const baixo = new Set(), novas = new Set(), niveis = [];
  let cena = null, falas = [], tempo = 0, aoFechar = null, letras = 0, cortina = 0, escolha = 0;

  tela.width = L; tela.height = A; ctx.imageSmoothingEnabled = false;
  function ajustar() {                                       // ampliação inteira, para os pixels ficarem todos iguais
    const d = devicePixelRatio || 1, cabe = Math.min(innerWidth * d / L, innerHeight * d / A);
    const e = (cabe >= 1 ? Math.floor(cabe) : cabe) / d;
    tela.style.width = L * e + 'px'; tela.style.height = A * e + 'px';
  }
  addEventListener('resize', ajustar); ajustar();

  const USADAS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Enter'];
  // Som: opcional, para as páginas que não o carregam. Cada cena diz a sua `musica` (e `camadas`); um nível sem isso toca 'pensar'.
  const som = n => window.Som?.efeito(n);
  // Marcas de som de um filme: [[instante, efeito], ...]; toca as que caem entre q0 e q1.
  const marcas = (lista, q0, q1) => lista?.forEach(([q, n]) => { if (q >= q0 && q < q1) som(n); });
  let aviso = 0;
  addEventListener('pointerdown', () => window.Som?.abre());
  addEventListener('keydown', ev => {
    window.Som?.abre();
    if (ev.code === 'KeyM' && !ev.repeat && window.Som) { Som.alterna(); aviso = 1.4; }
    if (USADAS.includes(ev.code)) ev.preventDefault();
    if (!ev.repeat) novas.add(ev.code.replace(/^Numpad(?=\d$)/, 'Digit'));                  // o teclado numérico também conta
    baixo.add(ev.code);
  });
  addEventListener('keyup', ev => baixo.delete(ev.code));
  addEventListener('blur', () => baixo.clear());

  const premiu = (...t) => t.some(k => novas.has(k));       // só no instante em que a tecla desce
  const segura = (...t) => t.some(k => baixo.has(k));
  const agir = () => premiu('KeyE', 'Space');

  // Mostra falas [{ quem, texto }]; o jogo pára enquanto houver diálogo. `depois` corre no fim.
  // Uma fala com `opcoes: [{ texto, fazer }]` deixa escolher (setas ou A/D, Enter); tem de ser a última. `etiqueta` aparece ao canto.
  function falar(lista, depois) { falas = lista.slice(); letras = 0; escolha = 0; aoFechar = depois || null; }

  // Move um corpo { x, y, v } com as teclas; `bate(x, y)` devolve true onde não se pode andar.
  function mover(p, dt, bate) {
    let dx = segura('KeyD', 'ArrowRight') - segura('KeyA', 'ArrowLeft');
    let dy = segura('KeyS', 'ArrowDown') - segura('KeyW', 'ArrowUp');
    p.anda = !!(dx || dy);
    if (!p.anda) return void (p.chao = 0);
    if ((p.chao = (p.chao || 0) - dt) <= 0) { p.chao = .24; som('passo'); }
    const n = Math.hypot(dx, dy), nx = p.x + dx / n * p.v * dt, ny = p.y + dy / n * p.v * dt;
    if (dx) p.lado = dx;
    p.dir = dx ? 'lado' : dy < 0 ? 'cima' : 'baixo';
    if (!bate(nx, p.y)) p.x = nx;                           // eixos separados: desliza nas paredes
    if (!bate(p.x, ny)) p.y = ny;
  }

  // AJUDA — quem demora numa etapa ouve o Tristan. A cena diz `etapa()` (um nome que muda quando se avança) e `ajudas()` (do empurrão à resposta, para o estado atual).
  // Cada espera conta-se em segundos de jogo, sem os diálogos. H pede já a dica seguinte.
  const ESPERAS = [30, 25, 30], REPETE = 40; let relogios = {}, quieto = 0;
  function ajuda(pedida) {
    const e = cena.etapa(), r = relogios[e] = relogios[e] || { t: 0, n: 0, dita: '' }, l = cena.ajudas(), i = Math.min(r.n, l.length - 1), texto = l[i];
    r.t = 0; if (!pedida && r.n >= l.length && texto === r.dita) return;                    // a última só se repete se a situação mudou
    r.n++; r.dita = texto; som('dica'); falar([{ quem: 'Tristan', texto, etiqueta: `HINT ${i + 1}/${l.length}` }]);
  }
  function vigia(dt) {
    quieto = novas.size || baixo.size ? 0 : quieto + dt;
    const e = cena.etapa(), r = relogios[e] = relogios[e] || { t: 0, n: 0, dita: '' }, falta = (r.n < cena.ajudas().length ? ESPERAS[r.n] ?? REPETE : REPETE) - (r.t += dt);
    if (falta <= 0 && quieto > (falta < -10 ? .3 : 1.2)) ajuda();                              // espera que largue as teclas, para não saltar a dica sem querer
  }

  function mudar(nova) { relogios = {}; quieto = 0; window.Som?.cala(); cena = nova; falas = []; aoFechar = null; cortina = 1; if (cena.iniciar) cena.iniciar(); }
  function nivel(n) { niveis.push(n); }
  // Um nível ganho chama isto: fica marcado no lobby e volta-se para lá.
  const feitos = new Set();
  // aoConcluir[id](novo) pode devolver uma cena (uma cutscene) para mostrar antes do lobby; `novo` diz se é a primeira vez.
  const aoConcluir = {};
  function concluir(id) { const novo = !feitos.has(id); feitos.add(id); som('vitoria'); mudar(aoConcluir[id]?.(novo) || Atrio); }

  function passo(dt) {
    window.Som?.musica(cena.musica !== undefined ? cena.musica : cena.id ? 'pensar' : null, cena.camadas, cena.forca); aviso = Math.max(0, aviso - dt);
    tempo += dt; cortina = Math.max(0, cortina - dt * 2.5);
    if (falas.length) {
      if (!letras) window.Som?.fala(falas[0].quem, falas[0].texto);                          // a voz dura conforme as palavras e cala-se quando se avança
      letras += dt * Math.min(70, falas[0].texto.length / (.75 * (window.Som?.duraFala(falas[0].quem, falas[0].texto) || .1)));   // o texto acaba pouco antes da voz
      const op = letras >= falas[0].texto.length && falas[0].opcoes;
      if (op && premiu('KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight')) som('escolhe');
      if (op) escolha = (escolha + op.length + premiu('KeyD', 'ArrowRight') - premiu('KeyA', 'ArrowLeft')) % op.length;
      if (premiu('Enter', 'Space', 'KeyE')) {
        if (letras < falas[0].texto.length) letras = 1e4;    // primeira tecla acaba de escrever, a segunda avança
        else if (op) { som('confirma'); const { fazer } = op[escolha]; falas = []; aoFechar = null; window.Som?.cala(); if (fazer) fazer(); }
        else { som('avanca'); falas.shift(); letras = 0; window.Som?.cala(); }
        if (!falas.length && aoFechar) { const f = aoFechar; aoFechar = null; f(); }
      }
    } else {
      if (premiu('KeyH') && cena.ajudas) ajuda(true);
      else if (premiu('KeyH') && cena.dica) som('dica'), falar([{ quem: 'Tristan', texto: cena.dica() }]);
      const esta = cena; cena.atualizar(dt);
      if (cena === esta && cena.ajudas && !falas.length) vigia(dt);
    }
    novas.clear();
  }
  function pintar() {
    cena.desenhar(ctx, tempo);
    if (falas.length) Arte.dialogo(ctx, falas[0], Math.floor(letras), cena.falaEmCima, escolha);
    if (aviso > 0) Arte.placa(ctx, Som.mudo ? 'Sound off (M)' : 'Sound on (M)', 160, 90, Pixel.P.a1);
    if (cortina > 0) {                                       // abre em quadrados, do centro para fora
      ctx.fillStyle = Pixel.P.k;
      for (let y = 0; y < A; y += 10) for (let x = 0; x < L; x += 10) if (Math.hypot(x - 155, (y - 85) * 1.5) / 210 > 1 - cortina) ctx.fillRect(x, y, 10, 10);
    }
  }
  let antes = 0;
  function ciclo(t) { const dt = Math.min((t - antes) / 1000, 1 / 20); antes = t; passo(dt); pintar(); requestAnimationFrame(ciclo); }
  function comecar(primeira) { mudar(primeira); requestAnimationFrame(t => { antes = t; ciclo(t); }); }

  return { L, A, ctx, niveis, nivel, feitos, concluir, aoConcluir, mudar, falar, som, marcas, mover, premiu, segura, agir, comecar, passo, pintar,
           get cena() { return cena; }, get aFalar() { return falas.length > 0; }, get fala() { return falas[0] || null; }, toque: false,
           escolher(i) { if (i < 0) letras = 1e4; else if (falas[0]?.opcoes?.[i] && letras >= falas[0].texto.length) { escolha = i; novas.add('Enter'); } } };
})();
