// SOM — sintetizador à maneira da NES: dois canais de pulso, um triângulo, ruído, e um piano elétrico extra (cor de jazz).
// Web Audio puro, sem ficheiros. As músicas são texto e estão em js/musicas.js. Canais: nesdev.org/wiki/APU
window.Som = (() => {
  const NOTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = n => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); if (!m) throw Error('nota ' + n); return NOTA[m[1]] + (m[2] === '#') - (m[2] === 'b') + 12 * (+m[3] + 1); };
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  // ---------- Acordes: 'Dm7', 'Bbmaj7', 'A/C#' ----------
  const TIPOS = { '': [0, 4, 7], m: [0, 3, 7], maj7: [0, 4, 7, 11], maj9: [0, 4, 7, 11, 2], m7: [0, 3, 7, 10], m9: [0, 3, 7, 10, 2], 7: [0, 4, 7, 10], 9: [0, 4, 7, 10, 2], 6: [0, 4, 7, 9], 69: [0, 4, 7, 9, 2], m6: [0, 3, 7, 9], '7sus': [0, 5, 7, 10], m7b5: [0, 3, 6, 10] };
  function acorde(s, sobe = 0) {
    const [cifra, baixo] = s.split('/'), m = /^([A-G][#b]?)(.*)$/.exec(cifra); if (!m || !TIPOS[m[2]]) throw Error('acorde ' + s);
    const pc = n => ((midi(n + '0') + sobe) % 12 + 12) % 12, r = pc(m[1]); return { r, b: baixo ? pc(baixo) : r, tons: TIPOS[m[2]].map(i => (r + i) % 12), quinta: (r + TIPOS[m[2]][2]) % 12 };
  }
  const perto = (pc, min) => min + ((pc - min) % 12 + 12) % 12;                               // a nota `pc` mais grave a partir de `min`

  // ---------- De música escrita para acontecimentos { t, canal, m, dur, vol, tipo } (tempos em semicolcheias) ----------
  function compila(mu) {
    const ev = [], N = mu.passos; let t = 0, ultima = null;
    mu.compassos.forEach((c, i) => {
      const seg = mu.compassos[i + 1] || mu.compassos[mu.volta || 0], sobe = c.sobe || 0, A = acorde(c.ac, sobe), P = acorde(seg.ac, seg.sobe || 0), g = { ...mu.base, ...c };
      let x = 0; const mel = [];
      for (const q of c.mel.split(' ')) { const [n, l] = q.split('/'), dur = +l; if (n !== 'r') mel.push({ x, m: midi(n) + sobe, dur }); x += dur; }
      if (x !== N) throw Error(`${mu.nome}, compasso ${i + 1}: ${x} em vez de ${N}`);
      for (const n of mel) {
        ev.push({ t: t + n.x, canal: 'melodia', m: n.m, dur: n.dur, vol: 1, tipo: g.onda });
        if (g.segunda === 'eco') ev.push({ t: t + n.x + 3, canal: 'eco', m: n.m, dur: Math.max(1, n.dur - 1), vol: .5, tipo: .125 });
        if (g.segunda === 'terceira') { let k = n.m - 3; while (!A.tons.includes(k % 12)) k--; ev.push({ t: t + n.x, canal: 'eco', m: k, dur: n.dur, vol: .75, tipo: .25 }); }     // a nota do acorde logo abaixo
      }
      const R = perto(A.b, 38), Q = perto(A.quinta, R), prox = perto(P.b, 38);
      for (const [p, qual, dur] of g.baixo) ev.push({ t: t + p, canal: 'baixo', m: { R, Q, O: R + 12, A: prox - 1 + (prox - 1 < 37 ? 12 : 0), S: perto(A.tons[3] ?? A.r, R) }[qual], dur, vol: 1 });
      const voz = A.tons.slice(1).map(pc => perto(pc, 54)).sort((a, b) => a - b); for (const [p, dur, v] of g.piano) for (const m of voz) ev.push({ t: t + p, canal: 'piano', m, dur, vol: v });
      for (const tipo in g.bateria) [...g.bateria[tipo]].forEach((h, p) => { if (h !== '.' && p < N) ev.push({ t: t + p, canal: 'ritmo', tipo, vol: h === 'X' ? 1 : h === 'x' ? .6 : .3, dur: 1 }); });
      t += N;
    });
    return { ev: ev.sort((a, b) => a.t - b.t), total: t, volta: (mu.volta || 0) * N, passo: 60 / mu.bpm / 4, mu };
  }

  // ---------- Vozes. Murmuram à medida do texto, mas não dizem palavras. Estudo e fontes em memoria/MUSICA.md ----------
  const VOGAIS = { a: [730, 1090, 2440], e: [530, 1840, 2480], i: [300, 2200, 2950], o: [570, 880, 2410], u: [320, 900, 2240] };   // formantes (Hz) de voz masculina
  // f0: altura (Hz). salto: até onde a melodia da fala sobe e desce (semitons). palavra: segundos por palavra média. boca: tamanho da boca (mais de 1 é mais pequena).
  // Stivardo e Tristan são instrumentos gravados (`som`, em js/notas.js), como em "O Pedro e o Lobo". tema: graus da escala ré mi sol lá si, que serve por cima de todas
  // as músicas; base: nota do grau 0 (MIDI); ritmo: em tempos; nota: segundos médios por nota.
  // A Isotta (`humana`) grunhe com a garganta de `murmurio`: ar (sopro), nariz (quanto soa pelo nariz), macia (0 a 1, corta o zumbido).
  // A IA continua a ser uma máquina: queda (dos harmónicos), teto (corte dos agudos, Hz), liga (quanto a voz se mantém entre sílabas), eco.
  const VOZES = {
    Stivardo: { som: 'clarinete', base: 62, tema: [3, 5, 4, 6, 5], ritmo: [1, 1, 1, 1, 2], nota: .19, palavra: .2, vol: 1.8 },
    Tristan: { som: 'violoncelo', base: 50, tema: [0, 3, 2, 1, 0], ritmo: [2, 1, 1, 1, 2], nota: .32, palavra: .24, vol: 2.1 },
    Isotta: { humana: true, f0: 192, salto: 2.2, palavra: .25, boca: 1.12, ar: .08, nariz: .35, macia: .7, vol: 1.25 },
    IA: { f0: 98, salto: 1.5, palavra: .33, boca: .85, queda: 1.2, ar: .06, teto: 3600, liga: .6, vibra: 6, notas: [1, 1.006, 1.5, 2, 3.01], eco: true, vol: 2.1 }
  };
  const quemE = q => ({ s: 'Stivardo', r: 'Tristan', n: 'Isotta', i: 'IA' })[q] || (VOZES[q] ? q : 'IA');  // quem não tem voz própria fala como a IA
  // Parte o texto em sílabas e dá-lhes tempo: o total cresce com o número de palavras (e um pouco com o tamanho delas), mais as pausas da pontuação.
  function silabas(v, texto) {
    const lista = []; let t = 0, frase = 0;
    for (const [, palavra, sinais] of texto.normalize('NFD').replace(/[\u0300-\u036f']/g, '').matchAll(/([A-Za-z0-9µ]+)([^A-Za-z0-9µ]*)/g)) {
      const p = palavra.toLowerCase(), g = [...(/\d/.test(p) ? 'nove' : p.length > 3 ? p.replace(/([^aeiouy])e$/, '$1') : p).matchAll(/([^aeiouy]*)([aeiouy]+)/g)], grupos = g.length ? g : [[0, p[0], 'e']];
      const dura = v.palavra * (.55 + .3 * grupos.length) / grupos.length;
      grupos.forEach(([, c, vo], i) => { const d = dura + Math.min(.6, Math.max(0, vo.length - 2) * .09); lista.push({ t, d, vogal: vo[0] === 'y' ? 'i' : vo[0], ataque: /[szfhxc]|th/.test(c) ? 'sopro' : /[ptkbdgqj]/.test(c) ? 'estalo' : '', fim: i === grupos.length - 1, frase }); t += d; });
      const u = lista[lista.length - 1]; if (/[.!?]/.test(sinais)) { u.sinal = /\?/.test(sinais) ? '?' : /!/.test(sinais) ? '!' : '.'; t += .28; frase++; } else if (/[,:;]/.test(sinais)) { u.sinal = ','; t += .14; }
    }
    const u = lista[lista.length - 1]; if (u && !u.sinal) u.sinal = '.';
    const T = u ? u.t + u.d : 0, k = T > 4 ? (4 + (T - 4) / 2) / T : T && T < .32 ? .32 / T : 1; for (const x of lista) { x.t *= k; x.d *= k; }     // acima de 4 s cresce só metade, para não cansar
    lista.dura = T * k; return lista;
  }
  // Melodia da fala: cada frase começa um pouco acima e desce; as perguntas sobem no fim e os gritos começam mais alto. Em semitons.
  function entoa(v, l, texto) {
    const frases = {}; for (const x of l) { const f = frases[x.frase] ||= { a: x.t }; f.b = x.t + x.d; f.sinal = x.sinal || f.sinal; }
    l.forEach((x, i) => {
      const f = frases[x.frase], k = (x.t - f.a) / Math.max(.01, f.b - f.a), r = Math.sin(i * 12.9898 + texto.length * 4.1) * 43758.5453, acaso = (r - Math.floor(r)) * 2 - 1;
      x.st = v.salto * (.55 * acaso + (f.sinal === '?' ? -.2 + 1.3 * k ** 3 : f.sinal === '!' ? .7 - .8 * k : .35 - .75 * k)); x.forca = (f.sinal === '!' ? 1.1 : 1) * (.9 + .14 * acaso);
    });
    return l;
  }
  // Grunhidos de gente, à maneira de um aldeão resmungão: "hm", "hrm", "uh". Calcula o som amostra a amostra, sem eco.
  // Cada abrir da garganta tem duração e força um pouco diferentes: é essa irregularidade que tira o ar de robô.
  function murmurio(v, texto, sr) {
    const l = entoa(v, silabas(v, texto), texto), G = []; let g = null;
    for (const x of l) { if (!g) G.push(g = { t: x.t, st: x.st, forca: x.forca, vogal: x.vogal, sopro: x.ataque === 'sopro' }); g.d = x.t + x.d - g.t; g.sinal = x.sinal; if (g.d > .25 || x.sinal) g = null; }     // junta sílabas curtas num só grunhido
    const N = Math.ceil((l.dura + .12) * sr), out = new Float32Array(N); let semente = texto.length * 7919 + 17; const acaso = () => (semente = (semente * 16807) % 2147483647) / 1073741823.5 - 1;
    // Ressoadores em cadeia (três da boca, um agudo e o do nariz) e o zero do nariz.
    const y1 = new Float64Array(5), y2 = new Float64Array(5), A = new Float64Array(5), B = new Float64Array(5), C = new Float64Array(5); let za = 1, zb = 0, zc = 0, x1 = 0, x2 = 0;
    const res = (k, f, l) => { const r = Math.exp(-Math.PI * l / sr); C[k] = -r * r; B[k] = 2 * r * Math.cos(2 * Math.PI * f / sr); A[k] = 1 - B[k] - C[k]; }, liso = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    let fase = 1, T = 1, forca = 1, deriva = 0, antes = 0, labios = 0, tom = 0, amp = 0, aberta = 0, k = -1, F = [500, 1300, 2450];
    for (let n = 0; n < N; n++) {
      const t = n / sr; while (k + 1 < G.length && t >= G[k + 1].t) k++;
      const q = G[Math.max(0, k)], soa = q.d * (q.sinal ? .95 : .84), u = (t - q.t) / soa;                                    // há sempre um silêncio entre grunhidos
      if (n % 32 === 0) {
        amp = k < 0 || u >= 1 ? 0 : liso((t - q.t) / (q.sopro ? .05 : .028)) * liso((1 - u) * soa / .06) * q.forca * (1 - .25 * u);
        aberta = (.25 + .75 * liso(u / .22)) * (1 - .7 * liso((u - .6) / .4));                                                               // a boca abre e volta a fechar num "m"
        const V = VOGAIS[q.vogal], nas = Math.min(1, v.nariz + (1 - aberta) * .5); [[280, 520], [1050, 1250], [2250, 2450]].forEach(([fecho, neutra], i) => { const alvo = fecho + ((V[i] * .55 + neutra * .45) - fecho) * aberta; F[i] += (alvo - F[i]) * .06; });
        for (let i = 0; i < 3; i++) res(i, F[i] * v.boca, [95 + 60 * nas, 150 + 90 * nas, 230][i]); res(3, 3500 * v.boca, 350); res(4, 270, 110);
        const fz = 270 + 110 * nas, r = Math.exp(-Math.PI * 110 / sr), c = -r * r, b = 2 * r * Math.cos(2 * Math.PI * fz / sr), a = 1 - b - c; za = 1 / a; zb = -b / a; zc = -c / a;
      }
      if (fase >= 1) {                                                                                                          // nova abertura da garganta
        fase -= 1; deriva = deriva * .93 + acaso() * .0045; const arco = 2.2 * Math.sin(Math.PI * Math.min(1, u * 1.15)) - 1 - (q.sinal === '?' ? -3.5 * liso((u - .3) / .6) : (q.sinal ? 3.2 : 1.4) * liso((u - .45) / .55));
        T = sr / (v.f0 * 2 ** ((q.st + arco) / 12) * (1 + deriva + acaso() * .009)); forca = 1 + acaso() * .09;
      }
      const ab = .42, fe = .11, sopra = fase < ab ? .5 - .5 * Math.cos(Math.PI * fase / ab) : fase < ab + fe ? Math.cos(Math.PI / 2 * (fase - ab) / fe) : 0; fase += 1 / T;
      const fluxo = sopra * forca, pulso = (fluxo - antes) * T * .12; antes = fluxo;
      const ar = acaso() * v.ar * (.35 + sopra) * (q.sopro && u < .22 ? 3 : 1); tom += (pulso - tom) * (1 - v.macia * .75);
      const bruto = (tom + ar) * amp; let x = bruto - .8 * labios; labios = bruto;                                             // os lábios deixam sair melhor os agudos
      const z = za * x + zb * x1 + zc * x2; x2 = x1; x1 = x; x = z;
      for (let i = 0; i < 5; i++) { const y = A[i] * x + B[i] * y1[i] + C[i] * y2[i]; y2[i] = y1[i]; y1[i] = y; x = y; }
      out[n] = x;
    }
    let s = 0, c = 0, pico = 0; for (const x of out) pico = Math.max(pico, Math.abs(x)); for (const x of out) if (Math.abs(x) > pico * .05) { s += x * x; c++; }
    const ganho = Math.min(.24 / Math.sqrt(s / Math.max(1, c)), .95 / (pico || 1)); for (let i = 0; i < N; i++) out[i] *= ganho;                 // todas as falas com o mesmo volume
    return out;
  }
  // Notas de uma fala: o tempo vem do número de palavras; começa pelo tema, continua com variações (que mudam com `vez`) e acaba conforme a pontuação.
  const GRAU = [0, 2, 5, 7, 9], altura = (v, g) => v.base + 12 * Math.floor(g / 5) + GRAU[((g % 5) + 5) % 5];
  function melodia(v, texto, vez = 0) {
    const frases = [...texto.matchAll(/([^.!?]+)([.!?]*)/g)].map(m => ({ n: (m[1].match(/[A-Za-z0-9'µ]+/g) || []).length, s: m[2][0] || '.' })).filter(f => f.n), T = frases.reduce((a, f) => a + f.n * v.palavra, 0), k = T > 4 ? (4 + (T - 4) / 2) / T : 1, l = [];
    let r = vez * 7919 + texto.length * 131 + 7, t = 0; const acaso = n => (r = (r * 16807) % 2147483647) % n, T0 = v.tema[0];
    frases.forEach((f, i) => {
      const D = Math.max(v.nota * 2, f.n * v.palavra * k), n = Math.max(2, Math.round(D / v.nota)), g = [], rit = []; let sobe = 0, inverte = false, ini = 0;
      for (let j = 0; j < n; j++) {
        const p = j % 5; if (p === 0 && (j || i || vez % 3)) { sobe = [-1, 0, 1, 1][acaso(4)]; inverte = acaso(3) === 0; ini = j === 0 && !i ? 0 : acaso(2); }      // o tema volta mais acima, mais abaixo ou ao contrário
        const q = v.tema[(p + ini) % 5]; g.push((inverte ? 2 * T0 - q + 3 : q) + sobe); rit.push(v.ritmo[p]);
      }
      g[n - 1] = f.s === '?' ? Math.max(g[n - 2] + 2, T0 + 3) : f.s === '!' ? Math.max(...g) + 1 : T0 <= g[n - 2] ? T0 : g[n - 2] - 1;
      for (let j = 0; j < n; j++) g[j] = Math.max(T0 - 2, Math.min(T0 + 6, g[j]));
      for (let j = 1; j < n; j++) if (g[j] === g[j - 1]) g[j] += j === n - 1 && f.s === '.' ? -1 : 1;                             // nunca a mesma nota duas vezes seguidas
      rit[n - 1] = Math.max(rit[n - 1], 1.6); const S = rit.reduce((a, b) => a + b, 0); let x = t;
      g.forEach((q, j) => { const d = D * rit[j] / S; l.push({ t: x, d, m: altura(v, q), forca: (j ? .82 + .012 * acaso(10) : 1) * (f.s === '!' ? 1.1 : 1) }); x += d; }); t = x + (i < frases.length - 1 ? .16 : 0);
    });
    l.dura = t; return l;
  }
  const gravadas = new WeakMap(), notasDe = c => {                                            // js/notas.js passa a som uma vez por contexto
    if (!gravadas.has(c)) { const o = {}; for (const n in window.Notas || {}) o[n] = Notas[n].notas.map(([m, b]) => { const a = new Int16Array(Uint8Array.from(atob(b), x => x.charCodeAt(0)).buffer), buf = c.createBuffer(1, a.length, Notas[n].sr), d = buf.getChannelData(0); for (let i = 0; i < a.length; i++) d[i] = a[i] / 32768; return { m, buf }; }); gravadas.set(c, o); }
    return gravadas.get(c);
  };
  const duraDe = (v, texto) => (v.som ? melodia(v, texto) : silabas(v, texto)).dura, duraFala = (quem, texto) => duraDe(VOZES[quemE(quem)], texto);

  // ---------- Instrumentos. Servem para o contexto normal e para o OfflineAudioContext ----------
  function banda(ctx, saida) {
    const onda = (f, n = 48) => { const re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) [re[k], im[k]] = f(k); return ctx.createPeriodicWave(re, im, { disableNormalization: true }); };
    const pulso = {}; for (const d of [.125, .25, .5]) pulso[d] = onda(k => [2 * Math.sin(Math.PI * k * d) / (Math.PI * k), 0]);
    const S = 64, deg = Array.from({ length: S }, (_, i) => Math.round((i < S / 2 ? i : S - 1 - i) / (S / 2 - 1) * 15) / 7.5 - 1);    // triângulo em 16 degraus
    const tri = onda(k => { let a = 0, b = 0; for (let i = 0; i < S; i++) { a += deg[i] * Math.cos(2 * Math.PI * k * i / S); b += deg[i] * Math.sin(2 * Math.PI * k * i / S); } return [a * 2 / S, b * 2 / S]; }, 24);
    const ruido = curto => { const n = curto ? 93 * 40 : 32767, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0); let r = 1; for (let i = 0; i < n; i++) { const b = (r ^ (r >> (curto ? 6 : 1))) & 1; r = (r >> 1) | (b << 14); d[i] = r & 1 ? 1 : -1; } return buf; };   // LFSR de 15 bits
    const RU = { longo: ruido(false), curto: ruido(true) };
    const mesa = ctx.createGain(), alto = ctx.createBiquadFilter(), baixo = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor();
    alto.type = 'highpass'; alto.frequency.value = 38; baixo.type = 'lowpass'; baixo.frequency.value = 12000; comp.threshold.value = -12; comp.ratio.value = 4; mesa.gain.value = .8;
    mesa.connect(alto); alto.connect(baixo); baixo.connect(comp); comp.connect(saida);
    const NIVEL = { melodia: .25, eco: .19, baixo: .25, piano: .12, ritmo: .36, efeitos: .3, voz: .5 }, canais = {};
    for (const n in NIVEL) { canais[n] = ctx.createGain(); canais[n].gain.value = NIVEL[n]; canais[n].connect(mesa); }
    const liga = (no, g, canal, t, fim) => { no.connect(g); g.connect(canais[canal]); no.start(t); no.stop(fim); no.onended = () => g.disconnect(); };
    function golpe(t, vol, buf, freq, dura, canal = 'ritmo') { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.loop = true; s.playbackRate.value = freq / ctx.sampleRate; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dura); liga(s, g, canal, t, t + dura); }
    function bombo(t, vol, de = 160, ate = 46, dura = .16) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(de, t); o.frequency.exponentialRampToValueAtTime(ate, t + dura * .6); g.gain.setValueAtTime(vol * 1.5, t); g.gain.exponentialRampToValueAtTime(.001, t + dura); liga(o, g, 'ritmo', t, t + dura); }
    // Som simples para efeitos: desliza de f0 para f1. forma: .125, .25, .5 (pulso) ou 'tri'.
    function tom(t, dura, f0, f1 = f0, forma = .5, vol = 1) { const o = ctx.createOscillator(), g = ctx.createGain(); o.setPeriodicWave(forma === 'tri' ? tri : pulso[forma]); o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dura); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.setValueAtTime(vol, t + dura * .5); g.gain.linearRampToValueAtTime(0, t + dura); liga(o, g, 'efeitos', t, t + dura); }
    const chia = (t, dura, freq, vol = 1, curto) => golpe(t, vol, curto ? RU.curto : RU.longo, freq, dura, 'efeitos');
    // Uma fala inteira. Stivardo e Tristan são instrumentos; a da Isotta vem feita de `murmurio`; a da IA é uma voz contínua: a garganta (harmónicos macios e sopro) passa por três filtros, que deslizam de vogal em vogal.
    let sala; const eco = () => { if (!sala) { sala = ctx.createDelay(1); const fb = ctx.createGain(), g = ctx.createGain(); sala.delayTime.value = .21; fb.gain.value = .5; g.gain.value = .45; sala.connect(fb); fb.connect(sala); sala.connect(g); g.connect(canais.voz); } return sala; };
    const gargantas = {};
    let rodizio = 0;
    // As notas gravadas: usa a mais próxima, acerta-lhe a altura e abafa-a no fim, para não arrastar.
    function instrumento(t0, v, texto, vez) {
      const l = melodia(v, texto, vez), todas = notasDe(ctx)[v.som] || [], sai = ctx.createGain(), nos = []; sai.connect(canais.voz);
      if (todas.length) for (const x of l) {
        const perto = Math.min(...todas.map(s => Math.abs(s.m - x.m))), op = todas.filter(s => Math.abs(s.m - x.m) < perto + .6), s = op[rodizio++ % op.length], o = ctx.createBufferSource(), g = ctx.createGain(), t = t0 + x.t;
        o.buffer = s.buf; o.playbackRate.value = 2 ** ((x.m - s.m) / 12); g.gain.setValueAtTime(v.vol * x.forca, t); g.gain.setTargetAtTime(0, t + x.d + .02, .035); o.connect(g); g.connect(sai); o.start(t); o.stop(t + x.d + .3); o.onended = () => g.disconnect(); nos.push(o);
      }
      return { fim: t0 + l.dura, cala(t) { sai.gain.setTargetAtTime(0, t, .02); nos.forEach(o => o.stop(t + .15)); } };
    }
    function fala(t0, v, texto, vez) {
      if (v.som) return instrumento(t0, v, texto, vez);
      if (v.humana) {
        const d = murmurio(v, texto, ctx.sampleRate), buf = ctx.createBuffer(1, d.length, ctx.sampleRate), o = ctx.createBufferSource(), g = ctx.createGain(); buf.copyToChannel(d, 0); o.buffer = buf; g.gain.value = v.vol; o.connect(g); g.connect(canais.voz); o.start(t0); o.onended = () => g.disconnect();
        return { fim: t0 + duraDe(v, texto), cala(t) { g.gain.setTargetAtTime(0, t, .015); o.stop(t + .12); } };
      }
      const l = entoa(v, silabas(v, texto), texto), fim = t0 + l.dura + .25, sai = ctx.createGain(), g = ctx.createGain(), teto = ctx.createBiquadFilter(), soma = ctx.createGain(), nos = [];
      teto.type = 'lowpass'; teto.frequency.value = v.teto; g.gain.value = 0; g.connect(teto); teto.connect(sai); sai.connect(canais.voz); if (v.eco) sai.connect(eco());
      const no = (n, q) => { n.start(t0); n.stop(fim); nos.push(n); return q ? n.connect(q) : n; }, onde = gargantas[v.queda] ||= onda(k => [0, 1 / k ** v.queda], 40);
      const oscs = v.notas.map(k => { const o = ctx.createOscillator(), h = ctx.createGain(); o.setPeriodicWave(onde); h.gain.value = 1 / v.notas.length ** .7; no(o, h); h.connect(soma); return [o, k]; });
      if (v.vibra) { const x = ctx.createOscillator(), h = ctx.createGain(); x.frequency.value = 5.2; h.gain.value = v.vibra; no(x, h); oscs.forEach(([o]) => h.connect(o.detune)); }
      const vento = ctx.createBufferSource(), sopro = ctx.createGain(), cons = ctx.createGain(), agudo = ctx.createBiquadFilter(); vento.buffer = RU.longo; vento.loop = true; vento.playbackRate.value = .6; sopro.gain.value = v.ar; no(vento, sopro); sopro.connect(soma);
      agudo.type = 'bandpass'; agudo.Q.value = .8; agudo.frequency.value = 3400 * v.boca; cons.gain.value = 0; vento.connect(agudo); agudo.connect(cons); cons.connect(teto);
      const peito = ctx.createBiquadFilter(), pg = ctx.createGain(); peito.type = 'lowpass'; peito.frequency.value = v.f0 * 1.6; pg.gain.value = .18; soma.connect(peito); peito.connect(pg); pg.connect(g);          // o corpo da voz, para não soar a telefone
      const boca = [[1, 4], [.75, 7], [.4, 9]].map(([h, q]) => { const b = ctx.createBiquadFilter(), x = ctx.createGain(); b.type = 'bandpass'; b.Q.value = q; x.gain.value = h; soma.connect(b); b.connect(x); x.connect(g); return b.frequency; });
      l.forEach((x, i) => {
        const t = t0 + x.t, abre = x.ataque ? Math.min(.022, x.d * .2) : 0, vai = i ? .016 : .001, f = v.f0 * 2 ** (x.st / 12);
        for (const [o, k] of oscs) { o.frequency.setTargetAtTime(f * k, t, i ? .022 : .001); o.frequency.setTargetAtTime(f * k * (x.sinal === '?' ? 1.12 : x.sinal ? .92 : .985), t + x.d * .5, .06); }
        VOGAIS[x.vogal].forEach((F, j) => boca[j].setTargetAtTime(F * v.boca, t, vai));
        if (x.ataque) { cons.gain.setTargetAtTime((x.ataque === 'sopro' ? .1 : .16) * v.vol, t, .003); cons.gain.setTargetAtTime(0, t + (x.ataque === 'sopro' ? .03 : .008), .008); }
        g.gain.setTargetAtTime(v.vol * x.forca, t + abre, .011); g.gain.setTargetAtTime(x.sinal ? 0 : v.vol * v.liga * (x.fim ? .6 : 1), t + x.d * (x.sinal ? .72 : .68), x.sinal ? .035 : .02);
      });
      nos[0].onended = () => { soma.disconnect(); g.disconnect(); cons.disconnect(); setTimeout(() => sai.disconnect(), v.eco ? 1500 : 0); };
      return { fim: t0 + l.dura, cala(t) { sai.gain.setTargetAtTime(0, t, .015); nos.forEach(n => n.stop(t + .12)); } };
    }
    const RITMO = {
      bombo, caixa: (t, v) => { golpe(t, v * .7, RU.longo, 16000, .13); bombo(t, v * .3, 240, 150, .07); }, prato: (t, v) => golpe(t, v * .38, RU.longo, 90000, .035), aberto: (t, v) => golpe(t, v * .3, RU.longo, 80000, .18),
      metal: (t, v) => golpe(t, v * .3, RU.curto, 60000, .05), tique: (t, v) => golpe(t, v * .9, RU.curto, 110000, .024), taque: (t, v) => golpe(t, v * .9, RU.curto, 70000, .028), estouro: (t, v) => golpe(t, v * .8, RU.longo, 26000, .9)
    };
    function toca(e, t, dur) {
      if (e.canal === 'ritmo') return RITMO[e.tipo](t, e.vol);
      const f = hz(e.m), g = ctx.createGain(), o = ctx.createOscillator(), fim = t + dur;
      if (e.canal === 'piano') {                                                               // FM simples, com o ataque de sino de um Rhodes
        const m = ctx.createOscillator(), mg = ctx.createGain(); o.frequency.value = f; m.frequency.value = f; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * .15, t + .5); m.connect(mg); mg.connect(o.frequency); m.start(t); m.stop(fim + .25);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(e.vol, t + .006); g.gain.exponentialRampToValueAtTime(e.vol * .35, t + Math.max(.05, dur)); g.gain.exponentialRampToValueAtTime(.001, fim + .22); return liga(o, g, 'piano', t, fim + .25);
      }
      o.frequency.value = f; o.setPeriodicWave(e.canal === 'baixo' ? tri : pulso[e.tipo]);
      if (e.canal === 'baixo') { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(e.vol, t + .004); g.gain.setValueAtTime(e.vol, Math.max(t + .005, fim - .02)); g.gain.linearRampToValueAtTime(0, fim); }
      else {
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(e.vol, t + .004); g.gain.exponentialRampToValueAtTime(e.vol * .55, t + .12); g.gain.setTargetAtTime(e.vol * .4, t + .12, .4); g.gain.setTargetAtTime(0, Math.max(t + .02, fim - .03), .008);
        if (dur > .32) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.8; lg.gain.setValueAtTime(0, t + .2); lg.gain.linearRampToValueAtTime(14, t + .42); l.connect(lg); lg.connect(o.detune); l.start(t); l.stop(fim + .03); }      // vibrato tardio
      }
      liga(o, g, e.canal, t, fim + .03);
    }
    return { toca, tom, chia, fala, canais, NIVEL, mesa };
  }
  // Instante de um passo, com um pouco de balanço nas semicolcheias fracas.
  const quando = (p, x) => (x + (Math.floor(x) % 2 ? p.mu.balanco || 0 : 0)) * p.passo;

  // ---------- Tocar: agenda 150 ms à frente, a cada 25 ms ----------
  let ctx, geral, b, fx, atual = null, mudo = false, volume = .8, tensao = 0;
  try { mudo = localStorage.getItem('nanochip-mudo') === '1'; } catch { /* sem armazenamento: começa com som */ }
  // iPhone e iPad: com o botão de silêncio ligado, calam o som das páginas, a não ser que elas digam que são um leitor de música.
  // Os iOS recentes têm `audioSession` para o dizer; nos antigos, um <audio> mudo em ciclo faz o mesmo efeito.
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); let mudinho = null;
  function leitor() {
    try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch { /* segue para o plano antigo */ }
    if (!IOS) return;
    if (!mudinho) {
      const n = 4000, v = new DataView(new ArrayBuffer(44 + n)), txt = (i, t) => [...t].forEach((l, k) => v.setUint8(i + k, l.charCodeAt(0)));   // WAV de meio segundo em silêncio, 8 bits, 8 kHz
      txt(0, 'RIFF'); v.setUint32(4, 36 + n, true); txt(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); txt(36, 'data'); v.setUint32(40, n, true);
      for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
      mudinho = new Audio(URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }))); mudinho.loop = true; mudinho.setAttribute('playsinline', '');
    }
    if (mudinho.paused) mudinho.play().catch(() => { /* só arranca dentro de um toque; tenta no seguinte */ });
  }
  function abre() { leitor(); if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); geral = ctx.createGain(); geral.gain.value = mudo ? 0 : 1; geral.connect(ctx.destination); b = banda(ctx, geral); fx = banda(ctx, geral); setTimeout(() => notasDe(ctx)); } if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); }   // no iOS também pode estar 'interrupted', depois de uma chamada
  const desvanece = q => { q.mesa.gain.cancelScheduledValues(ctx.currentTime); q.mesa.gain.setTargetAtTime(0, ctx.currentTime, .06); setTimeout(() => q.mesa.disconnect(), 500); };
  function para() { if (!atual) return; clearInterval(atual.id); desvanece(b); b = banda(ctx, geral); atual = null; }
  function toca(mu, camadas) {
    abre(); para(); b.mesa.gain.value = volume;
    const p = compila(mu), a = atual = { p, zero: ctx.currentTime + .1, i: 0, desvio: 0, fim: false }; if (camadas) camada(camadas);
    a.id = setInterval(() => {
      const ate = ctx.currentTime + .15;
      while (atual === a) {
        if (a.i >= p.ev.length) { if (mu.volta === undefined) { if (ctx.currentTime > a.zero + quando(p, p.total) + 2) para(); break; } a.desvio += p.total - p.volta; a.i = p.ev.findIndex(e => e.t >= p.volta); }
        const e = p.ev[a.i], t = a.zero + quando(p, e.t) + a.desvio * p.passo; if (t > ate) break; b.toca(e, Math.max(t, ctx.currentTime), e.dur * p.passo * .94); a.i++;
      }
    }, 25);
  }
  // Liga e desliga canais sem parar a música: { melodia: true, ritmo: false, ... }
  function camada(c) { for (const n in c) if (b.canais[n]) b.canais[n].gain.setTargetAtTime(c[n] ? b.NIVEL[n] : 0, ctx.currentTime, .05); }
  // ---------- No jogo ----------
  // O browser só deixa haver som depois de uma tecla ou de um toque; até lá, estas funções não fazem nada.
  const TODAS = { melodia: true, eco: true, piano: true, baixo: true, ritmo: true }; let pedida = null, marca = '', voz = null;
  // Quanto a música pesa em cada momento, de 0 (calmo) a 1 (intenso). Uma cena pode mandar outro valor em `forca`.
  // Nos momentos calmos a música fica baixa e recua muito quando alguém fala; nos intensos fica alta e quase não recua.
  const FORCA = { pensar: .25, jukebox: .3, fecho: .5, festa: .65, grandioso: .8 }, nivelDe = f => .33 + .32 * f, recuoDe = f => 10 ** ((-8 + 6.5 * f) / 20);
  // Pede a música da cena (chama-se a cada instante): só troca se for outra, e só mexe no resto se mudar.
  function musica(nome, camadas, forca) {
    if (!ctx || ctx.state !== 'running') return;
    const f = forca ?? FORCA[nome] ?? .5, fala = voz && ctx.currentTime < voz.fim + .1, alvo = nivelDe(f) * (fala ? recuoDe(f) : 1);
    if (nome !== pedida) { pedida = nome; marca = ''; volume = tensao = alvo; if (nome) toca(Musicas[nome]); else para(); }
    if (!nome || !atual) return; const m = JSON.stringify(camadas || 0); if (m !== marca) { marca = m; camada({ ...TODAS, ...camadas }); }
    if (Math.abs(alvo - tensao) > .004) { b.mesa.gain.setTargetAtTime(alvo, ctx.currentTime, alvo < tensao ? .06 : .25); tensao = alvo; }   // recua depressa, volta devagar
  }
  const n = s => hz(midi(s)), escada = (t, notas, passo, dura, forma, vol) => notas.forEach((q, i) => fx.tom(t + i * passo, dura, n(q), n(q), forma, vol));
  const MOTIVO = ['D5', 'A5', 'G5', 'B5', 'A5'];                                               // o motivo das três músicas também assina as vitórias
  const EFEITOS = {
    passo: t => fx.chia(t, .03, 9000, .16),
    avanca: t => fx.tom(t, .05, 784, 988, .25, .4), escolhe: t => fx.tom(t, .035, 660, 660, .125, .5), confirma: t => escada(t, ['D5', 'A5'], .06, .08, .25, .55), dica: t => escada(t, ['A5', 'E6'], .07, .09, .125, .5),
    entra: t => { fx.chia(t, .16, 20000, .25); escada(t, ['D4', 'G4', 'A4', 'D5'], .055, .07, .25, .5); }, sai: t => escada(t, ['A4', 'G4', 'D4'], .055, .07, .25, .45), trancada: t => { for (const d of [0, .13]) { fx.tom(t + d, .09, 98, 92, .5, .7); fx.chia(t + d, .05, 14000, .4, true); } },
    muda: t => fx.tom(t, .05, 440, 587, .125, .55), certo: t => escada(t, ['G5', 'B5', 'A5'], .07, .1, .25, .6), errado: t => { fx.tom(t, .12, 185, 175, .5, .6); fx.tom(t + .13, .22, 156, 131, .5, .6); },
    vitoria: t => { MOTIVO.forEach((q, i) => { fx.tom(t + i * .1, i === 4 ? .5 : .11, n(q), n(q), .5, .7); fx.tom(t + i * .1, i === 4 ? .5 : .11, n(q) * .5, n(q) * .5, .25, .4); }); ['D4', 'F#4', 'A4', 'D5'].forEach(q => fx.tom(t + .55, .7, n(q), n(q), .125, .4)); },
    clique: t => fx.chia(t, .04, 30000, .5, true), feixe: t => fx.tom(t, .5, 1174, 1180, .125, .22), cristal: t => escada(t, ['D6', 'A6', 'E6', 'B6'], .09, .3, .125, .28), cafe: t => { fx.chia(t, .35, 12000, .8); fx.tom(t, .12, 700, 180, .5, .4); },
    alarme: t => { for (let i = 0; i < 4; i++) fx.tom(t + i * .28, .2, i % 2 ? 587 : 784, undefined, .5, .5); }, carga: t => { fx.tom(t, 4.2, 55, 880, .25, .55); fx.tom(t, 4.2, 56, 1320, .125, .3); }, cargaCurta: t => fx.tom(t, .8, 80, 1100, .25, .6),
    disparo: t => { fx.chia(t, 1.2, 50000, 1); fx.tom(t, .9, 1760, 60, .5, .8); fx.chia(t, .5, 40000, .5, true); }, encolhe: t => { for (let i = 0; i < 9; i++) fx.tom(t + i * .22, .16, 500 * 1.13 ** i, 900 * 1.13 ** i, .25, .4); }, queda: t => fx.tom(t, 2.2, 1400, 220, .125, .35), pousa: t => { fx.tom(t, .12, 160, 60, 'tri', 1); fx.chia(t, .12, 9000, .5); },
    mensagem: t => escada(t, ['E6', 'B6'], .08, .12, .25, .4), vibra: t => { for (let i = 0; i < 6; i++) fx.tom(t + i * .05, .03, 116, 116, .5, .55); }, teclas: t => { for (let i = 0; i < 12; i++) fx.chia(t + i * .065, .015, 26000, .3, true); }, risco: t => fx.chia(t, .07, 24000, .5), acorda: t => { fx.tom(t, 1.3, 36.7, 73.4, .5, .8); fx.tom(t + .3, 1.2, 55, 110, .25, .5); fx.tom(t + .9, .7, 155.6, 155.6, .125, .4); },
    empurra: t => fx.tom(t, 4.6, 110, 440, .125, .4), estoura: t => { fx.tom(t, .07, 1200, 200, .5, .7); fx.chia(t + .03, .2, 30000, .7); }
  };
  function efeito(nome) { if (!ctx || ctx.state !== 'running' || mudo) return; if (!EFEITOS[nome]) throw Error('efeito ' + nome); EFEITOS[nome](ctx.currentTime + .004); }
  // Uma personagem murmura o texto inteiro. Cala quem estivesse a falar; com `segue`, espera que acabe.
  function fala(quem, texto, segue) {
    if (!ctx || ctx.state !== 'running' || mudo) return; let t = ctx.currentTime + .02;
    if (segue && voz) t = Math.max(t, voz.fim + .12); else cala(); const q = quemE(quem); voz = fx.fala(t, VOZES[q], texto, vezes[q] = (vezes[q] ?? -1) + 1);
  }
  const vezes = {};                                                                          // quantas vezes cada um já falou: o tema varia com isto
  let legenda = ''; function cala() { if (voz && ctx.currentTime < voz.fim + .2) voz.cala(ctx.currentTime); voz = null; legenda = ''; }
  // A cutscene chama isto a cada imagem com a legenda do momento; só fala o que for novo.
  function diz(quem, texto) {
    if (texto === legenda) return; const segue = !!legenda && texto.startsWith(legenda), novo = segue ? texto.slice(legenda.length) : texto;
    if (!segue) cala(); if (quem && novo.trim()) fala(quem, novo, segue); legenda = texto;
  }
  async function rendeVoz(quem, texto, vez = 0) { const v = VOZES[quemE(quem)], o = new OfflineAudioContext(1, Math.ceil(44100 * (duraFala(quem, texto) + (v.eco ? 1.5 : .4))), 44100); banda(o, o.destination).fala(.05, v, texto, vez); return o.startRendering(); }
  function corta() { if (ctx) { cala(); desvanece(fx); fx = banda(ctx, geral); } }                       // cala os efeitos compridos
  function alterna() { mudo = !mudo; if (ctx) geral.gain.setTargetAtTime(mudo ? 0 : 1, ctx.currentTime, .02); try { localStorage.setItem('nanochip-mudo', mudo ? '1' : '0'); } catch { /* fica só para esta vez */ } return mudo; }
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { ctx.suspend(); mudinho?.pause(); } else abre(); });
  // Desenha um efeito em memória, para o medir.
  async function rendeEfeito(nome) { const o = new OfflineAudioContext(1, 44100 * 5, 44100), velho = fx; fx = banda(o, o.destination); EFEITOS[nome](.01); fx = velho; return o.startRendering(); }
  function posicao() { if (!atual) return null; const { p } = atual; let x = (ctx.currentTime - atual.zero) / p.passo; if (atual.p.mu.volta !== undefined && x > p.total) x = p.volta + (x - p.total) % (p.total - p.volta); return Math.max(0, x); }
  // Desenha a música num ficheiro de áudio em memória, para a medir sem a ouvir.
  async function rende(mu, seg, so) { const p = compila(mu), T = Math.min(seg || 1e9, p.total * p.passo + 1.5), o = new OfflineAudioContext(1, Math.ceil(T * 44100), 44100), q = banda(o, o.destination); if (so) for (const n in q.canais) if (n !== so) q.canais[n].gain.value = 0; for (const e of p.ev) { const t = quando(p, e.t); if (t < T) q.toca(e, t + .02, e.dur * p.passo * .94); } return o.startRendering(); }
  return { toca, para, camada, posicao, compila, acorde, rende, abre, musica, efeito, fala, cala, diz, duraFala, FORCA, nivelDe, recuoDe, rendeVoz, corta, alterna, rendeEfeito, nomes: Object.keys(EFEITOS), get mudo() { return mudo; }, get estado() { return { ctx: ctx?.state, pedida, marca, tensao, fala: !!voz && ctx.currentTime < voz.fim }; }, get aTocar() { return atual?.p.mu || null; } };
})();
