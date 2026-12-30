// FÍSICA DO JOGO — funções puras, sem desenho nem estado.
// Regra: toda a física que decide o resultado de um nível vive aqui e tem teste em testes/testes.html.
// Cada função diz a fonte, porque o relatório tem de citar modelo, parâmetros e validação.
window.Fisica = (() => {
  const HBAR = 1.054571817e-34, ME = 9.1093837e-31, EV = 1.602176634e-19;

  // κ (nm^-1) para um eletrão livre com energia E < V (eV). Semana 1: κ ≈ 5,12·√(V−E).
  const kappa = (V, E) => Math.sqrt(2 * ME * (V - E) * EV) / HBAR * 1e-9;

  // Transmissão EXATA por uma barreira retangular (0 < E < V), L em nm.
  // T = 1 / (1 + V²·sinh²(κL) / (4E(V−E))). Limite κL >> 1: 16(E/V)(1−E/V)·e^(−2κL).
  function tunel(V, E, L) {
    const s = Math.sinh(kappa(V, E) * L);
    return 1 / (1 + V * V * s * s / (4 * E * (V - E)));
  }

  // Top-down lithography: Rayleigh/Abbe critical dimension (Week 2, Slides 4 and 31).
  // CD = k1 * lambda / NA (same units as lambda, e.g. nm). k1 = 0.5 gives d = lambda / 2NA (Slide 4).
  function rayleighCD(lambda, NA, k1 = 0.5) {
    return k1 * lambda / NA;
  }

  // Film thickness / etch depth: d = rate * time (nm/s * s -> nm).
  const etchDepth = (rate, time) => rate * time;

  // Wet (isotropic) vs. dry RIE (anisotropic) etch profile (Week 2, Slides 35-36).
  // Wet HF undercuts sideways by `depth` on each flank: totalWidth = targetWidth + 2 * depth.
  function etchProfile(targetWidth, depth, mode) {
    const undercut = mode === 'wet' ? depth : 0;
    return { undercut, totalWidth: targetWidth + 2 * undercut, depth };
  }

  // Resist mask erosion during etching: d_PR = depth / selectivity.
  const resistLoss = (depth, selectivity) => depth / selectivity;

  // Refletância de um espelho de Bragg λ/4 com N pares (nH, nL), no comprimento de onda central,
  // sobre um substrato nS, vindo do ar. Semana 5, slide 11.
  function bragg(N, nH, nL, nS) {
    const y = Math.pow(nH / nL, 2 * N) * nS;
    return ((1 - y) / (1 + y)) ** 2;
  }

  // Metassuperfície: lei de Snell generalizada, n1 = n2 = 1 (semana 5, slides 40-41).
  // Atraso de 2π a cada `periodo`: sin(θt) = sin(θi) + λ/período. Mesmas unidades.
  // Devolve o ângulo em graus, ou null se não houver feixe propagante.
  function metassuperficie(lambda, periodo, thetaIncGraus = 0) {
    const s = Math.sin(thetaIncGraus * Math.PI / 180) + lambda / periodo;
    return Math.abs(s) > 1 ? null : Math.asin(s) * 180 / Math.PI;
  }

  // HEMT: densidade da folha de eletrões (cm^-2) em função da tensão da porta (V).
  // Semana 6, eq. (5): VT = −0,12 V, 1,3e12 cm^-2 por volt, teto útil perto de +0,34 V.
  function hemt(VG, VT = -0.12, declive = 1.3e12, teto = 0.34) {
    return declive * Math.max(0, Math.min(VG, teto) - VT);
  }

  // Skyrmion empurrado por uma corrente na pista do desafio (semana 3, slides 24 a 27; simulações em mumax3).
  // J em 10¹² A/m², t em ns → posição em nm. Livre: 87 m/s a J = 2, desviado 14° (efeito Hall de skyrmions).
  // Na borda (y = −76 nm) só escorrega, a 31 m/s. Velocidades proporcionais a J. A J ≥ 3 a borda destrói-o.
  function skyrmion(J, t) {
    const v = 43.5 * J, a = 14 * Math.PI / 180, vx = v * Math.cos(a), vy = v * Math.sin(a), tb = 76 / vy;
    if (t < tb) return { x: -400 + vx * t, y: -vy * t, v, borda: false, vivo: true };
    return { x: -400 + vx * tb + 15.5 * J * (t - tb), y: -76, v: 15.5 * J, borda: true, vivo: J < 3 };
  }
  // Disco de permalloy com 10 nm de espessura: energia (aJ) de um só domínio e de um vórtice (semana 3, slide 13).
  const DISCOS = { 50: { dominio: 1.26, vortice: 2.36 }, 100: { dominio: 3.12, vortice: 3.02 }, 200: { dominio: 7.04, vortice: 3.73 } };

  // Crossbar de memristores: I_j = Σ_i V_i·G_ij (Ohm + Kirchhoff). G[i][j] em S, V em V → A.
  const crossbar = (V, G) => G[0].map((_, j) => V.reduce((s, v, i) => s + v * G[i][j], 0));

  // Porta do transístor que dá acesso a um memristor (nível 3). Zonas da semana 6, eq. (5) e fig. 11: abaixo de VT não há
  // canal; acima do teto (+0,34 V) os eletrões extra ficam no AlGaAs. SUPOSIÇÃO de jogo: escrever pede pelo menos 4e11 cm^-2.
  function ponte(VG, minimo = 4e11) {
    if (VG > 0.34) return 'leak';
    const n = hemt(VG); return n <= 0 ? 'off' : n < minimo ? 'weak' : 'on';
  }
  // Neurónio de memristores: soma das correntes a favor menos as contra, em µA. `w` são as correntes de cada entrada acesa (µA)
  // à tensão de leitura Vl; o peso negativo é um segundo memristor, na coluna que se subtrai.
  function neuronio(entradas, w, Vl = 0.2) {
    const G = w.map(p => [Math.max(0, p) / Vl * 1e-6, Math.max(0, -p) / Vl * 1e-6]);
    const [mais, menos] = crossbar(entradas.map(x => x * Vl), G); return Math.round((mais - menos) * 1e9) / 1e3;
  }
  // Regra do perceptrão: só um erro muda pesos, e só os das entradas acesas. `abertas` diz que memristores têm a porta aberta.
  // SUPOSIÇÃO: cada impulso muda sempre `passo` µA (10 µS a 0,2 V); num memristor real os passos não são todos iguais.
  function aprende(entradas, w, alvo, abertas, limiar = 15, passo = 2, max = 10) {
    const abriu = neuronio(entradas, w) >= limiar; if (abriu === alvo) return w.slice();
    return w.map((p, i) => entradas[i] && abertas[i] ? Math.max(-max, Math.min(max, p + (alvo ? passo : -passo))) : p);
  }

  return { kappa, tunel, rayleighCD, etchDepth, etchProfile, resistLoss, bragg, metassuperficie, hemt, skyrmion, DISCOS, crossbar, ponte, neuronio, aprende };
})();
