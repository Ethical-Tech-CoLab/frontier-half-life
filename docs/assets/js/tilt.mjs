// Cohort-card tilt (Ethical Tech CoLab design system §5.2), as progressive enhancement.
// Fine pointers only; touch, coarse pointers and reduced motion get no rotation, and every link
// keeps working. Rotation uses the lab spring (stiffness 170, damping 16, mass 0.5) and ±7°.
export const TILT = Object.freeze({ maxDegrees: 7, stiffness: 170, damping: 16, mass: 0.5 });

// Normalized pointer position in [0, 1] → target rotation in degrees.
export function tiltTarget(px, py, max = TILT.maxDegrees) {
  const x = Math.max(0, Math.min(1, px));
  const y = Math.max(0, Math.min(1, py));
  return { rotateX: (0.5 - y) * 2 * max, rotateY: (x - 0.5) * 2 * max };
}

// One spring step for both axes; four sub-steps per frame as in the lab guide.
export function springStep(state, target, seconds) {
  const next = { ...state };
  const dt = Math.min(seconds || 1 / 60, 0.032) / 4;
  for (let i = 0; i < 4; i += 1) {
    next.vx += (((target.rotateX - next.x) * TILT.stiffness) - next.vx * TILT.damping) / TILT.mass * dt;
    next.vy += (((target.rotateY - next.y) * TILT.stiffness) - next.vy * TILT.damping) / TILT.mass * dt;
    next.x += next.vx * dt;
    next.y += next.vy * dt;
  }
  const settled = Math.abs(target.rotateX - next.x) + Math.abs(target.rotateY - next.y) + Math.abs(next.vx) + Math.abs(next.vy) < 0.01;
  return settled ? { x: target.rotateX, y: target.rotateY, vx: 0, vy: 0, settled } : { ...next, settled };
}

export function initializeTilt({ document, matchMedia, requestAnimationFrame, cancelAnimationFrame, now }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const cards = [...document.querySelectorAll('.tilt-card')];
  const controls = cards.map((card) => {
    const scene = card.parentElement;
    let state = { x: 0, y: 0, vx: 0, vy: 0 };
    let target = { rotateX: 0, rotateY: 0 };
    let frame = 0;
    let last = 0;
    const animate = (time) => {
      state = springStep(state, target, (time - last) / 1000);
      last = time;
      card.style.transform = `rotateX(${state.x}deg) rotateY(${state.y}deg)`;
      frame = state.settled ? 0 : requestAnimationFrame(animate);
    };
    const aim = (next) => {
      target = next;
      if (!frame) { last = now(); frame = requestAnimationFrame(animate); }
    };
    // Removing (not zeroing) --gop lets the :focus-within static sheen still apply after a pointer leaves.
    const reset = (immediate) => {
      card.style.removeProperty('--gop');
      if (immediate) {
        card.style.removeProperty('--gx');
        card.style.removeProperty('--gy');
        cancelAnimationFrame(frame);
        frame = 0;
        state = { x: 0, y: 0, vx: 0, vy: 0 };
        target = { rotateX: 0, rotateY: 0 };
        card.style.transform = '';
      } else aim({ rotateX: 0, rotateY: 0 });
    };
    // Coordinates come from the untransformed scene, so the tilt never changes its own bounds.
    scene.addEventListener('pointermove', (event) => {
      if (reduce.matches || !fine.matches || event.pointerType === 'touch') return;
      const bounds = scene.getBoundingClientRect();
      const px = (event.clientX - bounds.left) / bounds.width;
      const py = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty('--gx', `${Math.max(0, Math.min(1, px)) * 100}%`);
      card.style.setProperty('--gy', `${Math.max(0, Math.min(1, py)) * 100}%`);
      card.style.setProperty('--gop', '1');
      aim(tiltTarget(px, py));
    });
    scene.addEventListener('pointerleave', () => reset(false));
    scene.addEventListener('pointercancel', () => reset(true));
    return { reset };
  });
  const resetAll = () => controls.forEach((control) => control.reset(true));
  reduce.addEventListener?.('change', resetAll);
  fine.addEventListener?.('change', resetAll);
  return controls.length;
}
