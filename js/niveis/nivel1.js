// LEVEL 1 — Top-down nanofabrication: 6-step lithography cycle (Week 2).
// Design and parameters: memoria/niveis/NIVEL_1.md
(() => {
  const TARGET_W = 250;                       // nm: gap width to resolve
  const NA = 0.70, K1 = 0.5;                  // lens NA (SUPOSIÇÃO) and process factor (d = lambda / 2NA, week 2, slide 4)
  const LAMBDAS = [436, 365, 193];            // nm: Hg g-line, Hg i-line, ArF laser

  const FLOORS = [[10, 104, 300, 50]];
  const WALK = [[10, 122, 304, 32]];          // Stivardo walks in front of pedestals
  const ORDER = ['DEP', 'COAT', 'EXP', 'DEV', 'ETCH', 'STRIP'];

  // Stations intentionally shuffled with NO numbers — player must order them
  const STATIONS = [
    { id: 'ETCH',  x: 42,  y: 118, label: 'ETCH' },
    { id: 'DEV',   x: 86,  y: 118, label: 'DEV' },
    { id: 'STRIP', x: 130, y: 118, label: 'STRIP' },
    { id: 'EXP',   x: 174, y: 118, label: 'EXP' },
    { id: 'DEP',   x: 218, y: 118, label: 'DEP' },
    { id: 'COAT',  x: 262, y: 118, label: 'COAT' }
  ];

  // Cross-section colours inspired by the 6-step top-down diagram
  const COL_SUB   = '#7d8590';  // grey substrate
  const COL_FILM  = '#1d63b8';  // blue SiO2 film
  const COL_RES   = '#e09132';  // orange photoresist
  const COL_EXP   = '#f5d29b';  // exposed photoresist
  const COL_MASK  = '#222226';  // black photomask
  const COL_LIGHT = '#8e44d9';  // purple exposure light

  let fundo, s, amigo;
  let step, lamIdx, etchMode, undercut, open, fim;

  const cd = () => Fisica.rayleighCD(LAMBDAS[lamIdx], NA, K1);
  const resolved = () => cd() <= TARGET_W;
  const bate = (x, y) => !Arte.dentro(WALK, x, y, 4) || (!open && x > 276);
  const perto = () => STATIONS.find(st => Math.abs(s.x - st.x) < 20 && s.y < 146);

  function resetLevel() {
    step = 0;          // 0=bare sub, 1=film, 2=resist, 3=exposed, 4=developed, 5=etched, 6=stripped
    lamIdx = 0;        // starts at 436 nm (fails resolution)
    etchMode = 'wet';  // starts at Wet HF (isotropic)
    undercut = false;
    open = false;
  }

  // Wrong-order feedback describes the physics goal WITHOUT naming the station
  function wrongOrderMsg() {
    const next = ORDER[step];
    if (next === 'DEP')   return 'Start from the bare base. Something needs to be laid down first.';
    if (next === 'COAT')  return 'Light cannot write directly on SiO2. Cover it with a sensitive layer.';
    if (next === 'EXP')   return 'You have the orange layer ready. Transfer the pattern using light.';
    if (next === 'DEV')   return 'The pattern is marked in the orange layer. Wash away the lit zones.';
    if (next === 'ETCH')  return 'The blue wall is now uncovered in the gaps. Carve into it.';
    if (next === 'STRIP') return 'The wall is carved, but leftover orange resist remains. Clean it off.';
    return 'Wrong order. Think about what comes next physically.';
  }

  function desenharPainelCorte(c, t) {
    const { P, R, caixa, texto } = Pixel;
    // Back-wall dark monitor (cross-section on left, readouts on right)
    caixa(c, 16, 20, 288, 74, P.n0, P.c3);
    R(c, P.c1, 17, 21, 286, 1);
    R(c, P.c0, 17, 92, 286, 1);

    const vx0 = 22, vw = 180, cx = vx0 + vw / 2;
    const subY = 72, subH = 14;
    const filmY = 60, filmH = 12;
    const resY = 48, resH = 12;
    const maskY = 36;

    // Two openings matching the diagram (symmetrical channels)
    const g1x = cx - 42, g2x = cx + 14, gw = 28;
    const inGaps = (drawFn) => { drawFn(g1x, gw); drawFn(g2x, gw); };

    // Viewport background
    R(c, '#161b26', vx0, 26, vw, 62);

    // 1. Substrate (always present)
    R(c, COL_SUB, vx0, subY, vw, subH);
    texto(c, 'Sub', vx0 + 4, subY + 4, P.k);

    // 2. Film (blue SiO2 — step >= 1)
    if (step >= 1) {
      R(c, COL_FILM, vx0, filmY, vw, filmH);
      if (step >= 5 || undercut) {
        const u = undercut ? 10 : 0;
        inGaps((gx, w) => {
          R(c, '#161b26', gx, filmY, w, filmH);
          if (u > 0) {
            R(c, P.r0, gx - u, filmY + 1, u, filmH - 1);
            R(c, P.r0, gx + w, filmY + 1, u, filmH - 1);
          }
        });
      }
      texto(c, 'SiO2', vx0 + 4, filmY + 3, P.br);
    }

    // 3. Photoresist (orange — steps 2..5; removed at step 6)
    if (step >= 2 && step < 6) {
      R(c, COL_RES, vx0, resY, vw, resH);
      if (step === 3) {
        inGaps((gx, w) => R(c, COL_EXP, gx, resY, w, resH));
      } else if (step >= 4) {
        inGaps((gx, w) => R(c, '#161b26', gx, resY, w, resH));
      }
    }

    // 4. Mask + purple light rays (shown at step 2 when near EXP, and at step 3)
    const stNear = perto();
    const showMask = (step === 2 && stNear && stNear.id === 'EXP') || step === 3;
    if (showMask) {
      R(c, COL_MASK, vx0, maskY, g1x - vx0, 4);
      R(c, COL_MASK, g1x + gw, maskY, g2x - (g1x + gw), 4);
      R(c, COL_MASK, g2x + gw, maskY, (vx0 + vw) - (g2x + gw), 4);
      const pulse = Math.floor(t * 6) % 3;
      inGaps((gx, w) => {
        const ax1 = gx + 8, ax2 = gx + w - 8;
        R(c, COL_LIGHT, ax1, 27 + pulse, 2, 18 - pulse);
        R(c, COL_LIGHT, ax2, 27 + pulse, 2, 18 - pulse);
        R(c, COL_LIGHT, ax1 - 1, 43, 4, 2);
        R(c, COL_LIGHT, ax2 - 1, 43, 4, 2);
      });
    }

    // Status banner inside cross-section
    if (undercut) {
      R(c, P.k, cx - 34, 30, 68, 10);
      texto(c, 'UNDERCUT!', cx, 31, P.r1, 'centro');
    } else if (open) {
      R(c, P.k, cx - 34, 30, 68, 10);
      texto(c, 'WALL CLEAR!', cx, 31, P.v1, 'centro');
    } else if (stNear && stNear.id === 'ETCH' && step < 5) {
      R(c, P.k, vx0 + 4, 28, vw - 8, 9);
      texto(c, 'Wet HF: side | Dry RIE: down', cx, 29, P.a1, 'centro');
    } else if (step === 2 && stNear && stNear.id === 'EXP') {
      R(c, P.k, cx - 38, 25, 76, 9);
      texto(c, `Gap: ${TARGET_W} nm`, cx, 26, P.p, 'centro');
    }

    // Right dark readout panel (everything turns green when complete)
    caixa(c, 206, 25, 92, 63, P.k, P.c2);
    const gapCol = open ? P.v1 : P.p;
    const lamCol = open ? P.v1 : (step >= 3 ? (resolved() ? P.v1 : P.r1) : P.p);
    const lamLblCol = open ? P.v1 : (step >= 3 ? (resolved() ? P.v1 : P.r1) : P.p);
    const etchCol = undercut ? P.r1 : (step >= 5 ? P.v1 : P.p);
    texto(c, `STEP ${step}/6`, 211, 29, open ? P.v1 : P.a1);
    texto(c, `GAP ${TARGET_W}nm`, 211, 40, gapCol);
    texto(c, 'Wavelength:', 211, 51, lamLblCol);
    texto(c, `${LAMBDAS[lamIdx]} nm`, 211, 61, lamCol);
    texto(c, etchMode === 'dry' ? 'DRY RIE ETCH' : 'WET HF ETCH', 211, 74, etchCol);
  }

  Motor.nivel({
    id: 1, nome: '1 The Cleanroom', semana: 2,
    iniciar() {
      fundo = fundo || Arte.chao(FLOORS, 1);
      s = { x: 26, y: 140, v: 66, dir: 'lado', lado: 1 };
      amigo = { x: 18, y: 132, lado: 1 };
      resetLevel();
      fim = false;
      Motor.falar([
        { quem: 'Tristan', texto: 'I cannot stop staring at that middle light up top. It never turns on.' },
        { quem: 'Tristan', texto: 'You want to reach the door ahead, but this SiO2 wall blocks the way.' },
        { quem: 'Tristan', texto: 'Use top-down nanofabrication to cut a 250 nm gap and lower it!' },
        { quem: 'Tristan', texto: 'The benches are shuffled. Walk to each step in the right order!' }
      ]);
    },
    // Hints from Tristan, from a nudge to the answer. The engine shows them after a while in the same step, or with H.
    etapa: () => 'step' + step,
    ajudas: () => [
      ['The wafer is bare. What must be there before we can cut anything?', 'We need the SiO2 film first. DEP means deposition.', 'Stand at DEP and press E.'],
      ['Light cannot write on SiO2. We need a layer that light can change.', 'That layer is the orange photoresist. COAT puts it on.', 'Stand at COAT and press E.'],
      ['Now light has to draw the pattern. EXP means exposure. Is our wavelength short enough?', `Shorter wavelengths print smaller gaps: CD = ${K1} × λ / ${NA.toFixed(2)}. We need ${TARGET_W} nm or less.`, 'At EXP, press Q until it says 193 nm. That prints 138 nm. Then press E.'],
      ['Light marked the resist in the gaps. Now those parts must be washed away.', 'Washing away the lit resist is called developing: DEV.', 'Stand at DEV and press E.'],
      ['The film is uncovered in the gaps. Carve it, but only straight down.', 'Wet HF cuts in every direction, also sideways. Dry RIE cuts downwards.', 'At ETCH, press Q until it says DRY RIE ETCH. Then press E.'],
      ['The gap is cut, but there is still orange resist on top.', 'STRIP takes the leftover resist off.', 'Stand at STRIP and press E.'],
      ['The wall is down! Walk right, to the EXIT.']
    ][step],
    atualizar(dt) {
      if (Motor.premiu('Escape')) return Motor.mudar(Atrio);
      Motor.mover(s, dt, bate);

      const st = perto();
      if (!st) return;

      // Q works anytime before the station is completed (no order spoiler)
      if (Motor.premiu('KeyQ')) {
        if (st.id === 'EXP' && step < 3) { lamIdx = (lamIdx + 1) % LAMBDAS.length; Motor.som('muda'); }
        else if (st.id === 'ETCH' && step < 5) {
          etchMode = etchMode === 'wet' ? 'dry' : 'wet'; Motor.som('muda');
          undercut = false;
        }
      }

      if (Motor.premiu('KeyE', 'Space')) {
        const ok = st.id === ORDER[step] && (st.id !== 'EXP' || resolved()) && (st.id !== 'ETCH' || etchMode === 'dry');
        Motor.som(ok ? 'certo' : 'errado');
        if (st.id !== ORDER[step]) {
          Motor.falar([{ quem: 'Tristan', texto: wrongOrderMsg() }]);
          return;
        }
        if (st.id === 'DEP') {
          step = 1;
          Motor.falar([{ quem: 'Tristan', texto: 'Blue SiO2 film laid on the substrate!' }]);
        } else if (st.id === 'COAT') {
          step = 2;
          Motor.falar([{ quem: 'Tristan', texto: 'Orange resist layer coated!' }]);
        } else if (st.id === 'EXP') {
          if (!resolved()) {
            Motor.falar([{ quem: 'Tristan', texto: `Wrong! That way CD would be ${Math.round(cd())} nm (above ${TARGET_W} nm). Press Q to switch.` }]);
          } else {
            step = 3;
            Motor.falar([{ quem: 'Tristan', texto: `That's right! CD = ${Math.round(cd())} nm, which fits the ${TARGET_W} nm gap!` }]);
          }
        } else if (st.id === 'DEV') {
          step = 4;
          Motor.falar([{ quem: 'Tristan', texto: 'Resist cleared! The blue film is now exposed in the gaps.' }]);
        } else if (st.id === 'ETCH') {
          if (etchMode === 'wet') {
            undercut = true;
            Motor.falar([{ quem: 'Tristan', texto: 'Wet HF etching is isotropic, so it cut sideways! Switch with Q and retry.' }]);
          } else {
            undercut = false;
            step = 5;
            Motor.falar([{ quem: 'Tristan', texto: 'Clean anisotropic dry RIE etch! Only downwards, no undercut.' }]);
          }
        } else if (st.id === 'STRIP') {
          step = 6;
          open = true;
          Motor.falar([{ quem: 'Tristan', texto: 'Leftover resist stripped! The wall is down. Head to the EXIT!' }]);
        }
      }

      if (open && s.x > 280 && !fim) {
        fim = true;
        Motor.falar([{ quem: 'Stivardo', texto: 'Ecco! Through the wall. Let us see what is next.' }], () => Motor.concluir(1));
      }
    },
    desenhar(c, t) {
      const { P, R, caixa, texto } = Pixel;
      c.drawImage(fundo.f, 0, 0);
      Arte.vida(c, fundo, t, FLOORS);
      desenharPainelCorte(c, t);

      // Shuffled bench pedestals (no numbers)
      const stNear = perto();
      STATIONS.forEach(st => {
        const done = ORDER.indexOf(st.id) < step;
        const active = stNear && stNear.id === st.id;
        caixa(c, st.x - 19, st.y - 13, 38, 13, done ? P.v1 : (active ? P.c3 : P.c1), P.k);
        R(c, active ? P.a1 : (done ? P.v1 : P.c2), st.x - 17, st.y - 11, 34, 2);
        texto(c, st.label, st.x, st.y - 9, done || active ? P.k : P.p, 'centro', 1, done || active ? null : P.k);   // black on light plates, no shadow
      });

      // Physical SiO2 barrier wall standing directly between Stivardo and the EXIT door
      if (!open) {
        R(c, COL_FILM, 281, 108, 10, 42);
        R(c, P.e2, 281, 108, 2, 42);
        R(c, P.k, 281, 107, 10, 1);
        R(c, P.k, 272, 95, 28, 10); texto(c, 'WALL', 286, 96, P.r1, 'centro');
      } else {
        R(c, P.v1, 290, 128, 8, 2); R(c, P.v1, 295, 125, 2, 8);
        R(c, P.k, 272, 95, 28, 10); texto(c, 'EXIT', 286, 96, P.v1, 'centro');
      }

      [[amigo, Arte.amigo], [s, Arte.steve]].sort((a, b) => a[0].y - b[0].y).forEach(([p, f]) => f(c, p, t));

      // Passive bottom bar text shown at any step (no Enter popup, no order spoiler)
      if (stNear) {
        let msg = `E to confirm ${stNear.label}`;
        if ((stNear.id === 'EXP' && step < 3) || (stNear.id === 'ETCH' && step < 5)) {
          msg = 'Q to switch, E to confirm';
        } else if (stNear.id === 'DEP' && step < 1) {
          msg = 'Lay SiO2 film | E to confirm';
        }
        Arte.placa(c, msg, 160, 166, P.a1);
      } else {
        Arte.placa(c, 'WASD move  E use  H hint', 160, 166, P.n5);
      }

      Arte.barra(c, this.nome);
    },
    get estado() {
      return { step, lambda: LAMBDAS[lamIdx], NA, CD: cd(), etchMode, undercut, open, s };
    }
  });
})();
