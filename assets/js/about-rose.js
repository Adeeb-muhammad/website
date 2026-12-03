/* About page: a chrome rose that turns with the pointer, wrapped in a
   constellation of light.

   The flower, its bloom, its sheen and the petals of light are CSS. The swarm
   is a small 2D canvas drawing a shell of points in three dimensions: a sphere
   of motes, each joined to its two nearest neighbours, turning slowly and
   painted additively so the links glow like a swarm seen from inside. The
   pointer pushes the shell open where it passes and sets it spinning a little
   faster, and a breath of film grain keeps the black from banding.

   It is the background from the Mercury page of projectphantom.space (a
   Three.js point sphere with bloom and grain), rebuilt in 2D: no WebGL, no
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

  /* ---- the shell ------------------------------------------------------- */

  const context = canvas?.getContext('2d', { alpha: true });

  // A soft round mote, drawn once and stamped many times.
  const sprite = (() => {
    const size = 64;
    const off = document.createElement('canvas');
    off.width = off.height = size;
    const ctx = off.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(0.2, 'rgba(226,232,255,.52)');
    g.addColorStop(0.52, 'rgba(150,158,206,.13)');
    g.addColorStop(1, 'rgba(120,126,180,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return off;
  })();

  // Three tiles of faint noise, cycled so the grain never sits still.
  const grainTiles = (() => {
    const size = 96;
    const tiles = [];
    for (let t = 0; t < 3; t++) {
      const off = document.createElement('canvas');
      off.width = off.height = size;
      const ctx = off.getContext('2d');
      const image = ctx.createImageData(size, size);
      for (let i = 0; i < image.data.length; i += 4) {
        const n = Math.random();
        image.data[i] = 232;
        image.data[i + 1] = 236;
        image.data[i + 2] = 255;
        image.data[i + 3] = n * n * n * 30;
      }
      ctx.putImageData(image, 0, 0);
      tiles.push(off);
    }
    return tiles;
  })();

  const patterns = context ? grainTiles.map(tile => context.createPattern(tile, 'repeat')) : [];

  const nodes = [];
  const links = [];
  const linkBuckets = Array.from({ length: 5 }, () => []);
  let width = 0;
  let height = 0;
  let unitX = 0;
  let unitY = 0;
  let cx = 0;
  let cy = 0;
  let visible = false;
  let running = false;
  let last = 0;
  let spin = 0;
  let lean = 0;

  const seed = () => {
    nodes.length = 0;
    links.length = 0;

    // A Fibonacci shell: evenly spread points, then a breath of jitter.
    // Density follows the stage, so a wide screen gets a full field of motes
    // instead of the same small ball of them spread thin.
    const count = Math.max(140, Math.min(360, Math.round((width * height) / 2600)));
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = golden * i;
      const jitter = 0.93 + Math.random() * 0.14;
      nodes.push({
        x: Math.cos(angle) * ring * jitter,
        y: y * jitter,
        z: Math.sin(angle) * ring * jitter,
        size: 1.2 + Math.random() * 1.7,
        alpha: 0.5 + Math.random() * 0.5,
        // A few carry a wider halo, the way bloom catches the nearest motes.
        hero: Math.random() < 0.14,
        phase: Math.random() * Math.PI * 2,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        sx: 0,
        sy: 0,
        depth: 1,
        heat: 0
      });
    }

    // Each point remembers its three closest neighbours on the shell. The
    // links are what make the swarm read as a web instead of loose dust, and
    // the third one keeps it joined up now that the field covers the stage.
    for (let i = 0; i < count; i++) {
      const best = [Infinity, Infinity, Infinity];
      const near = [-1, -1, -1];
      const a = nodes[i];
      for (let j = 0; j < count; j++) {
        if (j === i) continue;
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const d = dx * dx + dy * dy + dz * dz;
        for (let k = 0; k < 3; k++) {
          if (d < best[k]) {
            for (let m = 2; m > k; m--) {
              best[m] = best[m - 1];
              near[m] = near[m - 1];
            }
            best[k] = d;
            near[k] = j;
            break;
          }
        }
      }
      for (const j of near) if (j > i) links.push([i, j]);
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
    // The shell is stretched across the whole stage rather than fitted inside
    // it, so the swarm reaches every edge like the Mercury page's does instead
    // of hanging in a sphere in the middle of the frame.
    cx = width * 0.5;
    cy = height * 0.48;
    unitX = width * 0.6;
    unitY = height * 0.6;
    seed();
  };

  // Camera distance in sphere radii: the same shallow perspective the Mercury
  // page uses, so the far side of the shell is a little smaller than the near.
  const CAM = 3.15;
  const D_FAR = CAM / (CAM + 1);   // depth of the point furthest back
  const D_NEAR = CAM / (CAM - 1);  // depth of the point closest to the viewer

  const frame = now => {
    if (!running) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }

    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const time = now / 1000;

    // How hard the pointer is fingering the swarm: eased, so entering and
    // leaving the stage does not snap the shell.
    state.swirl += (state.swirlTarget - state.swirl) * Math.min(1, dt * 2.4);
    const swirl = state.swirl;

    // It turns on its own, leans toward the pointer, and speeds up under it.
    spin += (0.19 + swirl * 0.55) * dt;
    lean += (state.tiltY * 0.6 - lean) * Math.min(1, dt * 2.6);

    const cosY = Math.cos(spin);
    const sinY = Math.sin(spin);
    const cosX = Math.cos(lean);
    const sinX = Math.sin(lean);

    context.clearRect(0, 0, width, height);

    const reach = Math.min(width, height) * 0.4;
    const spring = 7;

    for (const node of nodes) {
      // Rotate around Y, then tilt around X, then project.
      const x1 = node.x * cosY + node.z * sinY;
      const z1 = node.z * cosY - node.x * sinY;
      const y1 = node.y * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;
      const depth = CAM / (CAM - z2);
      node.depth = depth;
      node.sx = cx + x1 * unitX * depth + node.ox;
      node.sy = cy + y1 * unitY * depth + node.oy;

      // The pointer pushes the shell open, and it springs back into place.
      const dx = node.sx - pointer.x;
      const dy = node.sy - pointer.y;
      const d = Math.hypot(dx, dy);
      let heat = 0;
      if (d < reach && d > 0.001) {
        heat = 1 - d / reach;
        const force = heat * heat * 1500;
        node.vx += (dx / d) * force * dt;
        node.vy += (dy / d) * force * dt;
      }
      node.heat = heat;

      node.vx += -node.ox * spring * dt;
      node.vy += -node.oy * spring * dt;
      const damp = Math.exp(-2.6 * dt);
      node.vx *= damp;
      node.vy *= damp;
      node.ox += node.vx * dt;
      node.oy += node.vy * dt;
    }

    const span = D_NEAR - D_FAR;
    const facing = depth => Math.max(0, Math.min(1, (depth - D_FAR) / span));

    context.globalCompositeOperation = 'lighter';

    // Links first, so the points sit on top of their own web. They are batched
    // into a few opacity steps: one path per step is much cheaper than a stroke
    // and a style change for every segment.
    context.lineWidth = 0.7;
    const STEPS = 5;
    const buckets = linkBuckets;
    for (let step = 0; step < STEPS; step++) buckets[step].length = 0;
    for (const [i, j] of links) {
      const a = nodes[i];
      const b = nodes[j];
      const face = (facing(a.depth) + facing(b.depth)) * 0.5;
      const alpha = 0.05 + face * 0.2 * (0.75 + a.alpha * 0.25);
      const step = Math.min(STEPS - 1, Math.max(0, Math.round(((alpha - 0.05) / 0.21) * (STEPS - 1))));
      const bucket = buckets[step];
      bucket.push(a.sx, a.sy, b.sx, b.sy);
    }
    for (let step = 0; step < STEPS; step++) {
      const bucket = buckets[step];
      if (!bucket.length) continue;
      context.strokeStyle = 'rgba(196,204,236,' + (0.05 + (step / (STEPS - 1)) * 0.21).toFixed(3) + ')';
      context.beginPath();
      for (let k = 0; k < bucket.length; k += 4) {
        context.moveTo(bucket[k], bucket[k + 1]);
        context.lineTo(bucket[k + 2], bucket[k + 3]);
      }
      context.stroke();
    }

    // Then the points: a soft bloom under a bright core, both scaled by depth.
    for (const node of nodes) {
      const face = facing(node.depth);
      const twinkle = 0.72 + Math.sin(time * 1.6 + node.phase) * 0.28;
      const alpha = (0.16 + face * 0.9) * node.alpha * twinkle;
      const size = node.size * node.depth * (0.9 + node.heat * 0.5);

      // Wide halos only where they read: the near half of the shell and the
      // few bloomed motes. Stamping one on every point costs more than it shows.
      if (node.hero) {
        context.globalAlpha = alpha * 0.24;
        context.drawImage(sprite, node.sx - size * 4.6, node.sy - size * 4.6, size * 9.2, size * 9.2);
      }
      if (face > 0.52) {
        context.globalAlpha = alpha * 0.34;
        context.drawImage(sprite, node.sx - size * 1.9, node.sy - size * 1.9, size * 3.8, size * 3.8);
      }
      context.globalAlpha = alpha;
      context.drawImage(sprite, node.sx - size, node.sy - size, size * 2, size * 2);
    }

    // A breath of grain over the whole stage, the way film sits on black.
    if (patterns.length) {
      context.globalAlpha = 0.55;
      context.fillStyle = patterns[Math.floor(time * 14) % patterns.length];
      const shiftX = Math.random() * 96;
      const shiftY = Math.random() * 96;
      context.save();
      context.translate(shiftX, shiftY);
      context.fillRect(-shiftX, -shiftY, width, height);
      context.restore();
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
    context.globalAlpha = 1;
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
