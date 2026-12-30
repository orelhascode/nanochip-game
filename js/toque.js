// TOQUE — botões no ecrã para telemóveis e tablets. Cada botão faz de tecla, por isso nenhuma cena precisa de saber que existe.
// Só aparece em ecrãs de toque (ou ao primeiro toque) e some-se se alguém usar um teclado verdadeiro.
(() => {
  const { P, R, caixa, texto, poli } = Pixel, tela = document.getElementById('jogo');
  const estilo = document.createElement('style');
  estilo.textContent = `
    .toque{position:fixed;inset:0;pointer-events:none;display:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
    .com-toque{touch-action:none;overscroll-behavior:none}.com-toque .toque{display:block}
    .toque button,.toque .cruz{position:absolute;padding:0;border:0;background:none;pointer-events:auto;touch-action:none;opacity:.82}
    .toque [hidden]{display:none!important}.toque canvas{width:100%;height:100%;pointer-events:none}.toque .carrega,.toque .carrega canvas{opacity:1;filter:brightness(1.35)}
    .toque .cruz{left:calc(env(safe-area-inset-left) + 10px);bottom:calc(env(safe-area-inset-bottom) + 12px);width:144px;height:144px}
    .toque .dir{right:calc(env(safe-area-inset-right) + 12px)}.toque .E{bottom:calc(env(safe-area-inset-bottom) + 22px);width:72px;height:72px}.toque .Q{bottom:calc(env(safe-area-inset-bottom) + 104px);width:56px;height:56px}
    .toque .cima{top:calc(env(safe-area-inset-top) + 6px);width:56px;height:44px}.toque .H{top:calc(env(safe-area-inset-top) + 54px)}.toque .M{top:calc(env(safe-area-inset-top) + 102px)}
    .toque .menu{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 8px);display:flex;flex-direction:column;gap:4px}.toque .menu button{position:static;width:132px;height:44px;opacity:.95}.toque .niveis{left:calc(env(safe-area-inset-left) + 8px)}.toque .historia{right:calc(env(safe-area-inset-right) + 8px)}.toque.no-titulo .M{top:calc(env(safe-area-inset-top) + 6px)}
    @media (orientation:portrait){.com-toque body{place-items:start center;padding-top:calc(env(safe-area-inset-top) + 60px);box-sizing:border-box}.toque .cruz{bottom:calc(env(safe-area-inset-bottom) + 60px)}.toque .E{bottom:calc(env(safe-area-inset-bottom) + 76px)}.toque .Q{bottom:calc(env(safe-area-inset-bottom) + 162px)}.toque .menu{bottom:calc(env(safe-area-inset-bottom) + 90px);gap:10px}.toque .menu button{width:150px;height:50px}.toque .H,.toque .M{top:calc(env(safe-area-inset-top) + 6px)}.toque .H{right:calc(env(safe-area-inset-right) + 132px)}.toque .M{right:calc(env(safe-area-inset-right) + 72px)}}`;
  document.head.append(estilo);
  const base = document.createElement('div'); base.className = 'toque'; document.body.append(base);

  const tecla = (tipo, code) => dispatchEvent(new KeyboardEvent(tipo, { code }));
  const desenho = (l, a, f) => { const k = document.createElement('canvas'); k.width = l; k.height = a; f(k.getContext('2d'), l, a); return k; };
  // Um botão de latão com a tecla que faz. Carregar é baixar a tecla; largar é levantá-la.
  function botao(classe, letra, code, l, a, nome, onde = base) {
    const b = document.createElement('button'); b.type = 'button'; b.className = classe; b.setAttribute('aria-label', nome);
    b.append(desenho(l, a, c => { caixa(c, 0, 0, l, a, P.k, P.k); caixa(c, 1, 1, l - 2, a - 2, P.n2, P.c3); R(c, P.c4, 2, 2, l - 4, 1); texto(c, letra, l / 2 | 0, (a - 7) / 2 | 0, P.br, 'centro'); }));
    const larga = () => { if (b.classList.contains('carrega')) { b.classList.remove('carrega'); tecla('keyup', code); } };
    b.addEventListener('pointerdown', e => { e.preventDefault(); if (e.isTrusted) b.setPointerCapture(e.pointerId); b.classList.add('carrega'); tecla('keydown', code); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, larga);
    onde.append(b); return b;
  }
  const E = botao('dir E', 'E', 'KeyE', 24, 24, 'Use'), Q = botao('dir Q', 'Q', 'KeyQ', 20, 20, 'Switch'), H = botao('dir cima H', 'H', 'KeyH', 24, 19, 'Hint'), M = botao('dir cima M', 'M', 'KeyM', 24, 19, 'Sound on or off'), X = botao('dir cima', 'Esc', 'Escape', 24, 19, 'Leave or skip');
  // Título: níveis à esquerda, cenas da história à direita, cada um com o seu nome.
  const menu = [['LEVEL 1', 'LEVEL 2', 'LEVEL 3'], ['MEMORY', 'AUTHOR', 'HOUSE', 'ENDING']].map((nomes, lado) => { const d = document.createElement('div'); d.className = 'menu ' + (lado ? 'historia' : 'niveis'); base.append(d); nomes.forEach((nome, i) => botao('', nome, 'Digit' + (i + 1 + lado * 3), 60, 20, nome.toLowerCase(), d)); return d; });

  // A cruz: o dedo pode deslizar de uma direção para outra, e nos cantos anda-se na diagonal.
  const cruz = document.createElement('div'); cruz.className = 'cruz'; cruz.setAttribute('aria-label', 'Move'); base.append(cruz);
  cruz.append(desenho(48, 48, c => {
    for (const [x, y] of [[16, 0], [16, 32], [0, 16], [32, 16], [16, 16]]) caixa(c, x, y, 16, 16, P.n2, P.c3);
    R(c, P.n2, 15, 17, 18, 14); R(c, P.n2, 17, 15, 14, 18); for (const s of [[[24, 4], [28, 10], [20, 10]], [[24, 43], [28, 37], [20, 37]], [[4, 24], [10, 20], [10, 28]], [[43, 24], [37, 20], [37, 28]]]) poli(c, P.br, s);
  }));
  const ativas = new Set(); let dedo = null;
  function rumo(novas) { for (const k of ativas) if (!novas.includes(k)) { ativas.delete(k); tecla('keyup', k); } for (const k of novas) if (!ativas.has(k)) { ativas.add(k); tecla('keydown', k); } cruz.classList.toggle('carrega', novas.length > 0); }
  function aponta(e) {
    const r = cruz.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, d = Math.hypot(x, y); if (d < .09) return rumo([]);
    const l = []; if (Math.abs(x) > d * .42) l.push(x > 0 ? 'ArrowRight' : 'ArrowLeft'); if (Math.abs(y) > d * .42) l.push(y > 0 ? 'ArrowDown' : 'ArrowUp'); rumo(l);
  }
  cruz.addEventListener('pointerdown', e => { e.preventDefault(); dedo = e.pointerId; if (e.isTrusted) cruz.setPointerCapture(dedo); aponta(e); });
  cruz.addEventListener('pointermove', e => { if (e.pointerId === dedo) aponta(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cruz.addEventListener(n, e => { if (e.pointerId === dedo) { dedo = null; rumo([]); } });

  // Tocar no próprio jogo: avança falas e filmes, começa no título, e escolhe a resposta em que se toca.
  const filme = () => Motor.cena?.duracao !== undefined, enter = () => { tecla('keydown', 'Enter'); tecla('keyup', 'Enter'); };
  tela.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return; e.preventDefault(); const f = Motor.fala;
    if (f?.caixas) { const r = tela.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * Motor.L, y = (e.clientY - r.top) / r.height * Motor.A, i = f.caixas.findIndex(([a, b, l, h]) => x >= a - 3 && x <= a + l + 3 && y >= b - 8 && y <= b + h + 8); if (i >= 0) Motor.escolher(i); return; }
    if (f?.opcoes) return Motor.escolher(-1);                                                  // ainda a escrever: mostra o texto todo, sem escolher
    if (f || filme() || Motor.cena === window.Titulo) enter();
  });

  const mostra = (el, sim) => { if (el.hidden === sim) el.hidden = !sim; };
  function arruma() {                                                                          // só os botões que servem na cena
    const titulo = Motor.cena === window.Titulo, anda = !titulo && !filme(), f = Motor.fala;
    menu.forEach(d => mostra(d, titulo)); base.classList.toggle('no-titulo', titulo); mostra(cruz, anda); mostra(E, anda); mostra(Q, anda && (Motor.cena === window.Casa || !!Motor.cena?.id)); mostra(H, anda && !!(Motor.cena?.dica || Motor.cena?.ajudas) && !f); mostra(X, !titulo && !f);
    if (cruz.hidden && ativas.size) rumo([]);
    if (Motor.toque) requestAnimationFrame(arruma);
  }
  function liga(sim) { if (Motor.toque === sim) return; Motor.toque = sim; document.documentElement.classList.toggle('com-toque', sim); dispatchEvent(new Event('resize')); if (sim) arruma(); else rumo([]); }
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') liga(true); }, true);
  addEventListener('keydown', e => { if (e.isTrusted) liga(false); });
  for (const n of ['touchend', 'click']) addEventListener(n, () => window.Som?.abre());        // alguns telemóveis só ligam o som aqui
  addEventListener('contextmenu', e => { if (Motor.toque) e.preventDefault(); });
  // Telemóvel ou computador? Conta o apontador principal (dedo ou rato); alguns Android dizem ter rato, por isso vê-se também o nome do browser.
  if (matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) liga(true);
})();
