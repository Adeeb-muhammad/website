/* About page: a chrome rose that turns with the pointer, with dust drifting
   around the flower.

   The flower, its light bloom, its sheen and the petals of light are CSS. The
   dust is a small 2D canvas: a few dozen soft motes orbiting the rose, drawn
   additively with short trails. The pointer opens a slow vortex in that dust:
   motes near it curl around the cursor and are swept outward, and the whole
   field turns a little quicker while the pointer is in the scene. No WebGL, no
   libraries, and it sleeps whenever the stage is off screen or the tab is
   hidden. */

const scene = document.querySelector('[data-rose-scene]');

if (scene) {
  const stage = scene.querySelector('[data-rose-stage]');
  const canvas = scene.querySelector('[data-rose-dust]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');

  /* ---- pointer --------------------------------------------------------- */

  const state = { tiltX: 0, tiltY: 0, targetX: 0, targetY: 0, swirl: 0, swirlTarget: 0 };
  const pointer = { x: -1e4, y: -1e4 };
  const parallax = { x: 0, y: 0 };

  const tilt = () => {
    state.tiltX += (state.targetX - state.tiltX) * 0.08;
    state.tiltY += (state.targetY - state.tiltY) * 0.08;

    scene.style.setProperty('--rx', (state.tiltY * -4.5).toFixed(2) + 'deg');
    scene.style.setProperty('--ry', (state.tiltX * 8).toFixed(2) + 'deg');
    scene.style.setProperty('--mx', (50 + state.tiltX * 55).toFixed(1) + '%');
    scene.style.setProperty('--my', (46 + state.tiltY * 55).toFixed(1) + '%');

    // The drifting petals lag slightly behind the pointer, which reads as depth.
    parallax.x += (state.tiltX * -30 - parallax.x) * 0.05;
    parallax.y += (state.tiltY * -30 - parallax.y) * 0.05;
    scene.style.setProperty('--px', parallax.x.toFixed(1) + 'px');
    scene.style.setProperty('--py', parallax.y.toFixed(1) + 'px');
    // The near petals swing a couple of degrees with the pointer as well.
    scene.style.setProperty('--pr', (state.tiltX * 2.6).toFixed(2) + 'deg');
  };

  if (stage) {
    stage.addEventListener('pointermove', event => {
      const rect = stage.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (reduced.matches) return;
      state.targetX = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
      state.targetY = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
      state.swirlTarget = 1;
    });
    stage.addEventListener('pointerleave', () => {
      state.targetX = 0;
      state.targetY = 0;
      state.swirlTarget = 0;
      pointer.x = pointer.y = -1e4;
    });
  }

  reduced.addEventListener?.('change', () => {
    state.targetX = 0;
    state.targetY = 0;
    state.swirlTarget = 0;
  });

  /* ---- dust ------------------------------------------------------------ */

  const context = canvas?.getContext('2d', { alpha: true });

  // A soft round mote, drawn once and stamped many times.
  const sprite = (() => {
    const size = 48;
    const off = document.createElement('canvas');
    off.width = off.height = size;
    const ctx = off.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(226,228,255,.55)');
    g.addColorStop(1, 'rgba(150,140,220,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return off;
  })();

  const motes = [];
  let width = 0;
  let height = 0;
  let visible = false;
  let running = false;
  let last = 0;

  const seed = () => {
    motes.length = 0;
    const count = Math.max(34, Math.min(150, Math.round((width * height) / 6500)));
    for (let i = 0; i < count; i++) {
      const hero = i % 24 === 0;
      motes.push({
        angle: Math.random() * Math.PI * 2,
        radius: 0.12 + Math.random() * 0.68,
        speed: (0.035 + Math.random() * 0.12) * (Math.random() < 0.35 ? -1 : 1),
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.25 + Math.random() * 0.55,
        size: hero ? 8 + Math.random() * 5 : 1.4 + Math.random() * 6.4,
        alpha: hero ? 0.5 : 0.16 + Math.random() * 0.55,
        vx: 0,
        vy: 0
      });
    }
  };

  const resize = () => {
    if (!canvas || !context) return;
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    seed();
  };

  const frame = now => {
    if (!running) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }

    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const time = now / 1000;

    const cx = width * 0.56;
    const cy = height * 0.46;
    const unit = Math.min(width, height) * 0.62;
    const sway = Math.sin(time * 0.14) * 0.06;

    // How strongly the vortex is open: eased, so entering and leaving the
    // stage does not snap the field.
    state.swirl += (state.swirlTarget - state.swirl) * Math.min(1, dt * 2.4);
    const swirl = state.swirl;
    const damp = Math.exp(-6.3 * dt);
    const vortex = Math.min(260, Math.min(width, height) * 0.42);

    // Fade the previous frame instead of clearing, so each mote keeps a trail.
    context.globalCompositeOperation = 'destination-out';
    context.fillStyle = 'rgba(0,0,0,0.1)';
    context.fillRect(0, 0, width, height);

    context.globalCompositeOperation = 'lighter';

    for (const mote of motes) {
      // With the vortex open the whole field turns faster, as if the air moved.
      mote.angle += mote.speed * (1 + swirl * 0.85) * dt;
      mote.wobble += mote.wobbleSpeed * dt;

      const radius = mote.radius + Math.sin(mote.wobble) * 0.035;
      const x = cx + Math.cos(mote.angle + sway) * radius * unit;
      const y = cy + Math.sin(mote.angle * 0.94 + sway) * radius * unit * 0.66;

      // The pointer opens a vortex: nearby motes curl around it and are swept
      // out of the way, then drift back into their orbit.
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const distance = Math.hypot(dx, dy);
      let heat = 0;
      if (distance < vortex && distance > 0.001) {
        heat = 1 - distance / vortex;
        const force = heat * heat * 1100;
        const nx = dx / distance;
        const ny = dy / distance;
        mote.vx += (-ny + nx * 0.32) * force * dt;
        mote.vy += (nx + ny * 0.32) * force * dt;
      }
      mote.vx *= damp;
      mote.vy *= damp;

      const px = x + mote.vx;
      const py = y + mote.vy;
      const flicker = 0.72 + Math.sin(mote.wobble * 1.7) * 0.28;
      const alpha = mote.alpha * flicker * (0.5 + radius * 0.8 + heat * 0.45);

      // A short streak behind each mote, so the field reads as motion.
      if (mote.prevX !== undefined) {
        const dxp = px - mote.prevX;
        const dyp = py - mote.prevY;
        if (dxp * dxp + dyp * dyp > 0.01) {
          context.globalAlpha = alpha * 0.5;
          context.strokeStyle = 'rgba(214,218,255,0.9)';
          context.lineWidth = Math.max(0.5, mote.size * 0.34);
          context.beginPath();
          context.moveTo(mote.prevX, mote.prevY);
          context.lineTo(px, py);
          context.stroke();
        }
      }
      mote.prevX = px;
      mote.prevY = py;

      context.globalAlpha = alpha;
      context.drawImage(sprite, px - mote.size / 2, py - mote.size / 2, mote.size, mote.size);
    }

    context.globalAlpha = 1;
    context.globalCompositeOperation = 'source-over';
  };

  const start = () => {
    if (running || !context || reduced.matches) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  const stop = () => {
    running = false;
    if (!context) return;
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, width, height);
  };

  // The About view starts hidden, so the canvas has no size until it is shown:
  // measure lazily and re-measure whenever its box changes.
  const measure = () => {
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    if (Math.abs(rect.width - width) > 1 || Math.abs(rect.height - height) > 1) resize();
    return true;
  };

  if (canvas && context) {
    measure();

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => measure()).observe(canvas);
    } else {
      window.addEventListener('resize', measure);
    }

    // Only animate while the stage is on screen.
    const target = stage || canvas;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting);
        if (visible && measure()) start();
        else if (!visible) stop();
      }, { threshold: 0.01 }).observe(target);
    } else {
      visible = true;
      if (measure()) start();
    }

    reduced.addEventListener?.('change', () => { if (reduced.matches) stop(); else if (visible && measure()) start(); });
  }

  /* ---- the tilt loop --------------------------------------------------- */

  const loop = () => {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    tilt();
  };

  if (fine.matches) loop();
}
