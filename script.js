/**
 * QuantumLearn AI — single-qubit live simulator
 * State is a genuine complex 2-vector [a, b] representing a|0> + b|1>.
 * Gates are real 2x2 complex matrices applied via matrix-vector multiplication.
 * Nothing here is a canned animation — every number on screen is computed.
 */
(() => {
  const SQRT1_2 = Math.SQRT1_2;

  // Complex number helpers: {re, im}
  const c = (re, im = 0) => ({ re, im });
  const cAdd = (a, b) => c(a.re + b.re, a.im + b.im);
  const cMul = (a, b) => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  const cAbs2 = (a) => a.re * a.re + a.im * a.im;
  const cArg = (a) => Math.atan2(a.im, a.re);

  // 2x2 complex gate matrices
  const GATES = {
    H: [
      [c(SQRT1_2), c(SQRT1_2)],
      [c(SQRT1_2), c(-SQRT1_2)],
    ],
    X: [
      [c(0), c(1)],
      [c(1), c(0)],
    ],
    Y: [
      [c(0), c(0, -1)],
      [c(0, 1), c(0)],
    ],
    Z: [
      [c(1), c(0)],
      [c(0), c(-1)],
    ],
  };

  // state = [a, b], starts at |0>
  let state = [c(1), c(0)];

  function applyGate(name) {
    const m = GATES[name];
    const [a, b] = state;
    const newA = cAdd(cMul(m[0][0], a), cMul(m[0][1], b));
    const newB = cAdd(cMul(m[1][0], a), cMul(m[1][1], b));
    state = [newA, newB];
    render();
  }

  function resetState() {
    state = [c(1), c(0)];
    render();
  }

  function fmt(n) {
    const v = Math.abs(n) < 0.005 ? 0 : n;
    return (v >= 0 ? '+' : '') + v.toFixed(2);
  }

  function render() {
    const [a, b] = state;
    const p0 = cAbs2(a);
    const p1 = cAbs2(b);

    // Bloch-style projection: polar angle from probability, azimuth from relative phase.
    const theta = 2 * Math.acos(Math.min(1, Math.sqrt(p0))); // 0 at |0>, PI at |1>
    const phi = cArg(b) - cArg(a);

    const cx = 120, cy = 120, r = 100;
    // Project the state onto the vertical great circle (x = sin(theta)*cos(phi)) for a simple 2D read.
    const vx = cx + r * Math.sin(theta) * Math.cos(phi);
    const vy = cy - r * Math.cos(theta);

    const vectorEl = document.getElementById('stateVector');
    const dotEl = document.getElementById('stateDot');
    if (vectorEl && dotEl) {
      vectorEl.setAttribute('x2', vx.toFixed(1));
      vectorEl.setAttribute('y2', vy.toFixed(1));
      dotEl.setAttribute('cx', vx.toFixed(1));
      dotEl.setAttribute('cy', vy.toFixed(1));
    }

    const pct0 = Math.round(p0 * 100);
    const pct1 = 100 - pct0;

    const barZero = document.getElementById('barZero');
    const barOne = document.getElementById('barOne');
    const pctZero = document.getElementById('pctZero');
    const pctOne = document.getElementById('pctOne');
    if (barZero) barZero.style.width = pct0 + '%';
    if (barOne) barOne.style.width = pct1 + '%';
    if (pctZero) pctZero.textContent = pct0 + '%';
    if (pctOne) pctOne.textContent = pct1 + '%';

    const readout = document.getElementById('stateReadout');
    if (readout) {
      const aStr = `(${fmt(a.re)}${a.im !== 0 ? fmt(a.im) + 'i' : ''})`.replace('(+', '(');
      const bStr = `(${fmt(b.re)}${b.im !== 0 ? fmt(b.im) + 'i' : ''})`.replace('(+', '(');
      readout.textContent = `ψ = ${aStr}|0⟩ + ${bStr}|1⟩`;
    }
  }

  function measure() {
    const [a] = state;
    const p0 = cAbs2(a);
    const outcome = Math.random() < p0 ? 0 : 1;
    state = outcome === 0 ? [c(1), c(0)] : [c(0), c(1)];
    render();
    const resultEl = document.getElementById('measureResult');
    if (resultEl) {
      resultEl.textContent = `Measured: |${outcome}⟩ — state collapsed. Probabilities were ${Math.round(p0 * 100)}% / ${100 - Math.round(p0 * 100)}%.`;
    }
  }

  function init() {
    document.querySelectorAll('.gate-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyGate(btn.dataset.gate);
        const resultEl = document.getElementById('measureResult');
        if (resultEl) resultEl.textContent = '';
      });
    });
    const measureBtn = document.getElementById('measureBtn');
    const resetBtn = document.getElementById('resetBtn');
    if (measureBtn) measureBtn.addEventListener('click', measure);
    if (resetBtn) resetBtn.addEventListener('click', () => {
      resetState();
      const resultEl = document.getElementById('measureResult');
      if (resultEl) resultEl.textContent = '';
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
