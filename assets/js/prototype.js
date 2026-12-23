/* ==========================================================================
   ShuttleSlot Flagship — VFX Sprite Compositing Engine (Scene 02 & Scene 03)
   - Scene 02: Crystal-sharp Living-Breath Cinemagraph (`scene-02-breath.mp4`, ZERO blur)
               + 40-node Elastic Spring Net + Minimal 2-line Headline
   - Scene 03: Background-Free Spinning Real Shuttlecock Sprite (`scene-03-spin.mp4`)
               TRIGGERED REAL-TIME SMASH: Crossing threshold X fires an autonomous,
               blistering 426 KM/H smash straight into the 3D emerald court mat
               (independent of scroll speed!), with impact flash, camera micro-shake,
               concentric shockwaves, sparks & rebound — resets cleanly on scroll up!
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
   1. Living 60fps Canvas: Spring Net (S02) + 3D Emerald Court & Real-Time Impact (S03)
   -------------------------------------------------------------------------- */
class VfxArenaCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.rafId = null;
    this.running = false;
    this.time = 0;

    this.state = {
      s02Opacity: 1,
      s02Progress: 0,
      s03Opacity: 0,
      s03Progress: 0,
      smashPhase: 'ready', // 'ready' | 'plunging' | 'impacted'
      smashFlight: 0,      // 0..1 autonomous flight timer
      smashImpact: 0,      // 0..1 autonomous impact explosion timer (runs independent of scroll!)
      pointerX: 0.5,
      pointerY: 0.5,
    };

    // 40-node elastic wave simulation for the badminton net top tape
    this.netNodes = 40;
    this.netDisp = new Float32Array(this.netNodes);
    this.netVel = new Float32Array(this.netNodes);

    // Pre-seeded radial court-mat impact dust & sparks
    this.impactSparks = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
      return {
        dx: Math.cos(a) * (95 + Math.random() * 290),
        dy: Math.sin(a) * (22 + Math.random() * 70) - (48 + Math.random() * 140),
        r: 1.2 + Math.random() * 2.5,
      };
    });

    if (this.ctx) {
      this.resize();
      this.bindEvents();
    }
  }

  bindEvents() {
    let timer = null;
    window.addEventListener('resize', () => {
      clearTimeout(timer);
      timer = setTimeout(() => this.resize(), 150);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stop();
      else this.start();
    });
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setState(partial) {
    Object.assign(this.state, partial);
  }

  pluckNet(normX, impulse = 15) {
    const idx = Math.max(2, Math.min(this.netNodes - 3, Math.round(normX * (this.netNodes - 1))));
    this.netVel[idx] += impulse;
    this.netVel[idx - 1] += impulse * 0.6;
    this.netVel[idx + 1] += impulse * 0.6;
  }

  start() {
    if (!this.ctx || this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.time += 0.016;
      this.stepPhysics();
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  stepPhysics() {
    const tension = 0.16;
    const damping = 0.945;
    const restore = 0.036;
    const acc = new Float32Array(this.netNodes);
    for (let i = 1; i < this.netNodes - 1; i++) {
      acc[i] = (this.netDisp[i - 1] + this.netDisp[i + 1] - 2 * this.netDisp[i]) * tension - this.netDisp[i] * restore;
    }
    for (let i = 1; i < this.netNodes - 1; i++) {
      this.netVel[i] = (this.netVel[i] + acc[i]) * damping;
      this.netDisp[i] += this.netVel[i];
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (this.state.s02Opacity > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.state.s02Opacity;
      this.drawElasticNetTape(ctx, w, h);
      ctx.restore();
    }

    if (this.state.s03Opacity > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.state.s03Opacity;
      this.drawCourtAndSmashImpact(ctx, w, h);
      ctx.restore();
    }
  }

  drawElasticNetTape(ctx, w, h) {
    const netY = h * 0.54;
    const n = this.netNodes;

    const grad = ctx.createLinearGradient(0, netY, w, netY);
    grad.addColorStop(0, 'rgba(248, 250, 252, 0.05)');
    grad.addColorStop(0.50, 'rgba(248, 250, 252, 0.24)');
    grad.addColorStop(0.72, 'rgba(52, 211, 153, 0.52)');
    grad.addColorStop(1, 'rgba(248, 250, 252, 0.16)');

    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * w;
      const y = netY + this.netDisp[i];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.0;
    ctx.shadowColor = 'rgba(16, 185, 129, 0.35)';
    ctx.shadowBlur = 10;
    ctx.stroke();
  }

  drawCourtAndSmashImpact(ctx, w, h) {
    const p = this.state.s03Progress;
    const imp = this.state.smashImpact; // 0..1 autonomous real-time explosion
    const flight = this.state.smashFlight; // 0..1 autonomous smash streak
    const isPlunging = this.state.smashPhase === 'plunging';

    // 1. Sleek 3D-Perspective Emerald PVC Court Floor below
    const horizonY = h * 0.67;
    const vanishX = w * (0.56 + (this.state.pointerX - 0.5) * 0.03);
    const camZ = 8.4 - p * 1.1;
    const focal = Math.min(w, h) * 0.85;

    const matGlow = ctx.createLinearGradient(0, horizonY, 0, h);
    matGlow.addColorStop(0, 'rgba(5, 8, 15, 0)');
    matGlow.addColorStop(0.42, `rgba(6, 78, 59, ${0.15 + imp * 0.26})`);
    matGlow.addColorStop(1, `rgba(5, 150, 105, ${0.24 + imp * 0.30})`);
    ctx.fillStyle = matGlow;
    ctx.fillRect(0, horizonY, w, h - horizonY);

    const project = (wx, wz) => {
      const dz = Math.max(0.4, camZ - wz);
      const scale = focal / dz;
      return {
        x: vanishX + wx * scale * 0.52,
        y: horizonY + 1.55 * scale * 0.28,
      };
    };

    const baseAlpha = 0.22 + (imp > 0 ? Math.sin(Math.min(1, imp) * Math.PI) * 0.55 : 0);
    [-3.05, -2.59, 0, 2.59, 3.05].forEach((lx, idx) => {
      const a = project(lx, 0);
      const b = project(lx, 8.8);
      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, 'rgba(248, 250, 252, 0.02)');
      grad.addColorStop(1, idx === 0 || idx === 4 ? `rgba(248, 250, 252, ${baseAlpha * 0.95})` : `rgba(52, 211, 153, ${baseAlpha * 0.65})`);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = idx === 0 || idx === 4 ? 1.8 : 1.0;
      ctx.stroke();
    });

    [1.6, 3.6, 5.4, 7.2, 8.5].forEach((lz) => {
      const left = project(-3.05, lz);
      const right = project(3.05, lz);
      ctx.beginPath();
      ctx.moveTo(left.x, left.y);
      ctx.lineTo(right.x, right.y);
      ctx.strokeStyle = `rgba(248, 250, 252, ${Math.min(0.48, (lz / 8.8) * baseAlpha * 0.72)})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });

    // 2. Dense High-Velocity 34° Speed Lines (28 crisp multi-layer streaks conveying 426 KM/H!)
    const streakK = isPlunging ? 3.8 : imp > 0 && imp < 0.45 ? 1.8 : 0.65;
    ctx.save();
    ctx.translate(w * 0.5, h * 0.46);
    ctx.rotate((34 * Math.PI) / 180);
    const totalStreaks = 28;
    for (let i = 0; i < totalStreaks; i++) {
      const band = (i / (totalStreaks - 1) - 0.5);
      const yOff = band * (h * 0.96) + Math.sin(i * 2.1) * 14;
      const baseSpeed = 160 + (i % 5) * 75;
      const shift = ((this.time * (baseSpeed * streakK) + i * 193) % (w * 1.55)) - w * 0.78;
      const len = (140 + (i % 4) * 115) * (isPlunging ? 1.75 : 1.05);
      const alphaCore = isPlunging ? 0.42 : 0.17;
      const lg = ctx.createLinearGradient(shift - len, yOff, shift, yOff);
      lg.addColorStop(0, 'rgba(217, 249, 157, 0)');
      if (i % 4 === 0) {
        lg.addColorStop(0.7, `rgba(255, 255, 255, ${alphaCore * 0.85})`);
        lg.addColorStop(1, `rgba(217, 249, 157, ${alphaCore * 1.2})`);
      } else if (i % 2 === 0) {
        lg.addColorStop(1, `rgba(217, 249, 157, ${alphaCore})`);
      } else {
        lg.addColorStop(1, `rgba(52, 211, 153, ${alphaCore * 1.05})`);
      }
      ctx.beginPath();
      ctx.moveTo(shift - len, yOff);
      ctx.lineTo(shift, yOff);
      ctx.strokeStyle = lg;
      ctx.lineWidth = i % 5 === 0 ? (isPlunging ? 2.4 : 1.4) : (isPlunging ? 1.3 : 0.85);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Multi-Ribbon Supersonic Smash Wake (5 parallel slipstream trails + 2 Mach shock chevrons!)
    const xStart = -w * 0.12;
    const yStart = -h * 0.12;
    const xImpact = w * 0.67;
    const yImpact = h * 0.81;

    if (flight > 0.01) {
      const tailFade = Math.max(0, 1 - imp * 1.6);
      if (tailFade > 0.01) {
        const dx = xImpact - xStart;
        const dy = yImpact - yStart;
        const dist = Math.hypot(dx, dy) || 1;
        // Unit perpendicular vector for parallel slipstream ribbons flanking the feathers
        const nx = -dy / dist;
        const ny = dx / dist;
        const ux = dx / dist;
        const uy = dy / dist;

        const cx = xStart + dx * flight;
        const cy = yStart + dy * flight;

        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        const ribbonOffsets = [-46, -22, 0, 22, 46];
        ribbonOffsets.forEach((off, idx) => {
          const isCenter = idx === 2;
          const tailLen = isCenter ? 520 : idx === 1 || idx === 3 ? 420 : 310;
          const tx = cx - ux * Math.min(tailLen, dist * flight) + nx * off;
          const ty = cy - uy * Math.min(tailLen, dist * flight) + ny * off;
          const hx = cx + nx * (off * 0.45);
          const hy = cy + ny * (off * 0.45);

          const rg = ctx.createLinearGradient(tx, ty, hx, hy);
          rg.addColorStop(0, 'rgba(16, 185, 129, 0)');
          rg.addColorStop(0.55, isCenter ? `rgba(52, 211, 153, ${0.55 * tailFade})` : `rgba(52, 211, 153, ${0.32 * tailFade})`);
          rg.addColorStop(1, isCenter ? `rgba(255, 255, 255, ${0.92 * tailFade})` : `rgba(217, 249, 157, ${0.72 * tailFade})`);

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.strokeStyle = rg;
          ctx.lineWidth = isCenter ? 3.8 : idx === 1 || idx === 3 ? 2.1 : 1.2;
          if (isCenter) {
            ctx.shadowColor = '#10b981';
            ctx.shadowBlur = 20;
          } else {
            ctx.shadowBlur = 0;
          }
          ctx.stroke();
        });

        // 2 Crisp Aerodynamic Air-Pressure Shock Chevrons slicing through air around the plunging shuttle
        if (isPlunging && flight > 0.12 && flight < 0.96) {
          for (let c = 0; c < 2; c++) {
            const back = c * 74 + 18;
            const spread = 56 + c * 34;
            const tipX = cx - ux * back;
            const tipY = cy - uy * back;
            const wingBack = 92 + c * 28;
            const lx = tipX - ux * wingBack + nx * spread;
            const ly = tipY - uy * wingBack + ny * spread;
            const rx = tipX - ux * wingBack - nx * spread;
            const ry = tipY - uy * wingBack - ny * spread;

            ctx.beginPath();
            ctx.moveTo(lx, ly);
            ctx.quadraticCurveTo(tipX + ux * 16, tipY + uy * 16, rx, ry);
            ctx.strokeStyle = c === 0
              ? `rgba(255, 255, 255, ${0.58 * tailFade})`
              : `rgba(217, 249, 157, ${0.38 * tailFade})`;
            ctx.lineWidth = c === 0 ? 2.0 : 1.2;
            ctx.stroke();
          }
        }

        ctx.restore();
      }
    }

    // 4. Real-Time Court Floor Impact Flash, 3 Concentric Shockwaves & Radial Sparks!
    if (imp > 0.005) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const flashAlpha = Math.max(0, 1 - imp * 1.8) * 0.95;
      if (flashAlpha > 0.01) {
        const fg = ctx.createRadialGradient(xImpact, yImpact, 2, xImpact, yImpact, 210);
        fg.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha})`);
        fg.addColorStop(0.28, `rgba(217, 249, 157, ${flashAlpha * 0.78})`);
        fg.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.ellipse(xImpact, yImpact, 230, 70, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let r = 0; r < 3; r++) {
        const localR = Math.max(0, Math.min(1, imp * 1.4 - r * 0.16));
        if (localR <= 0) continue;
        const rx = 24 + localR * Math.min(w * 0.50, 620);
        const ry = rx * 0.25;
        const ringAlpha = (1 - localR) * 0.90;
        ctx.beginPath();
        ctx.ellipse(xImpact, yImpact, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r === 0
          ? `rgba(217, 249, 157, ${ringAlpha})`
          : `rgba(16, 185, 129, ${ringAlpha * 0.88})`;
        ctx.lineWidth = r === 0 ? 2.8 : 1.4;
        ctx.stroke();
      }

      for (const sp of this.impactSparks) {
        const sx = xImpact + sp.dx * imp;
        const sy = yImpact + sp.dy * imp + 160 * imp * imp;
        const sa = Math.max(0, (1 - imp) * 0.95);
        ctx.beginPath();
        ctx.arc(sx, sy, sp.r * (1 - imp * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 249, 157, ${sa})`;
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

/* --------------------------------------------------------------------------
   2. Video Sprite Loader
   -------------------------------------------------------------------------- */
async function tryLoadLoopVideo(videoEl, src, initialRate = 1.0) {
  if (!videoEl) return false;
  try {
    const res = await fetch(src, { method: 'HEAD' });
    if (!res.ok) return false;
  } catch {
    return false;
  }

  return new Promise((resolve) => {
    videoEl.src = src;
    videoEl.defaultPlaybackRate = initialRate;
    videoEl.addEventListener('loadeddata', () => {
      videoEl.playbackRate = initialRate;
      videoEl.play().catch(() => {});
      resolve(true);
    }, { once: true });
    videoEl.addEventListener('error', () => resolve(false), { once: true });
    videoEl.load();
  });
}

function splitManifestoWords() {
  const el = document.getElementById('s02-manifesto');
  if (!el) return [];
  const emeraldWords = new Set(['tĩnh', 'lặng.', 'bùng', 'nổ.']);
  const words = el.textContent.trim().replace(/\s+/g, ' ').split(' ');
  el.innerHTML = '';
  const tokens = [];
  words.forEach((word, idx) => {
    const span = document.createElement('span');
    span.className = 'word-token';
    if (emeraldWords.has(word)) span.classList.add('is-emerald');
    span.textContent = word;
    el.appendChild(span);
    if (idx < words.length - 1) el.appendChild(document.createTextNode(' '));
    tokens.push(span);
  });
  return tokens;
}

function initMicroInteractions(canvas, lenis) {
  let lastY = window.innerHeight * 0.5;
  const s02Beam = document.getElementById('s02-beam');

  window.addEventListener('pointermove', (e) => {
    const nx = e.clientX / window.innerWidth;
    const ny = e.clientY / window.innerHeight;
    canvas.setState({ pointerX: nx, pointerY: ny });

    const netY = window.innerHeight * 0.54;
    if ((lastY < netY && e.clientY >= netY) || (lastY > netY && e.clientY <= netY)) {
      canvas.pluckNet(nx, (e.clientY > lastY ? 1 : -1) * 16);
    }
    lastY = e.clientY;

    if (s02Beam && !prefersReducedMotion) {
      s02Beam.style.transform = `translate3d(${((nx - 0.5) * 28).toFixed(1)}px, ${((ny - 0.5) * 16).toFixed(1)}px, 0)`;
    }
  }, { passive: true });

  document.querySelectorAll('.btn-magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      btn.style.transform = `translate3d(${(relX * 8).toFixed(1)}px, ${(relY * 6).toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });

  document.getElementById('btn-rewind-top')?.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.9 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   3. Scroll Choreography:
      - Scene 02: Crystal-sharp from frame 1 (ZERO blur!)
      - Scene 03: Autonomous Real-Time Smash Triggered at Scroll Threshold X!
   -------------------------------------------------------------------------- */
function initScrollChoreography(canvas, wordTokens, spinVideo, hasSpinVideo) {
  const readoutEl = document.getElementById('header-scene-readout');
  const speedNumEl = document.getElementById('s03-speed-num');
  const hasMotionLibs = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (prefersReducedMotion || !hasMotionLibs) return { lenis: null };

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('js-motion-ready');

  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.94,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* === SCENE 02 — CRYSTAL-SHARP LIVING BREATH (185vh, ZERO BLUR!) === */
  const s02Target = document.querySelector('.scene--02.has-breath-video #s02-breath-video') || document.getElementById('s02-bg-img');
  const s02Copy = document.getElementById('s02-copy');
  const s02ScrollCue = document.getElementById('s02-scroll-cue');
  const s02NetMarker = document.getElementById('s02-net-marker');

  const tl02 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-02',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        const fade = p > 0.90 ? Math.max(0, 1 - (p - 0.90) / 0.10) : 1;
        canvas.setState({ s02Progress: p, s02Opacity: fade });
        if (readoutEl && p < 0.95) readoutEl.textContent = '02 · TRƯỚC LƯỢT GIAO CẦU';
      },
    },
  });

  tl02.to(s02ScrollCue, { opacity: 0, y: 16, duration: 0.12, ease: 'none' }, 0);

  // Keep 1:1 native 720p pixel sharpness (ZERO upscaling!) with whisper-subtle horizontal glide
  const isBreathVideo = s02Target && s02Target.id === 's02-breath-video';
  tl02.fromTo(
    s02Target,
    { opacity: 0.98, x: 14, yPercent: isBreathVideo ? -50 : 0 },
    { opacity: 1.00, x: 0, yPercent: isBreathVideo ? -50 : 0, duration: 0.42, ease: 'power2.out' },
    0
  );

  if (wordTokens.length > 0) {
    tl02.to(
      wordTokens,
      {
        opacity: 1,
        y: 0,
        duration: 0.08,
        stagger: { each: 0.34 / wordTokens.length, from: 'start' },
        ease: 'power2.out',
      },
      0.04
    );
  }

  tl02.to(s02Copy, { opacity: 0.08, y: -22, duration: 0.18, ease: 'power1.in' }, 0.78);
  tl02.to([s02Target, s02NetMarker], { opacity: 0.14, duration: 0.18, ease: 'none' }, 0.82);

  /* === SCENE 03 — TRIGGERED REAL-TIME SMASH AT SCROLL THRESHOLD X === */
  const s03Stage = document.querySelector('#scene-03 .scene__stage');
  const s03Shuttle = document.getElementById('s03-shuttle');
  const s03Hud = document.getElementById('s03-corner-hud');
  const s03Stat1 = document.getElementById('s03-stat-1');
  const s03Stat2 = document.getElementById('s03-stat-2');
  const s03Stat3 = document.getElementById('s03-stat-3');

  // Park shuttlecock COMPLETELY OFF-SCREEN (top-left outside viewport) until scroll crosses Trigger X!
  const setPoisedState = () => {
    gsap.killTweensOf([s03Shuttle, s03Stage, s03Stat1, s03Stat2, s03Stat3, s03Hud]);
    gsap.set(s03Stage, { x: 0, y: 0 });
    gsap.set(s03Shuttle, { x: '-78vw', y: '-68vh', rotation: 16, scale: 0.88, opacity: 1 });
    gsap.set([s03Stat1, s03Stat2, s03Stat3], { opacity: 0, y: 18 });
    gsap.set(s03Hud, { opacity: 0.88, y: 0 });
    if (speedNumEl) speedNumEl.textContent = '000';
    if (hasSpinVideo && spinVideo) spinVideo.playbackRate = 6.0;
    canvas.setState({ smashPhase: 'ready', smashFlight: 0, smashImpact: 0 });
  };
  setPoisedState();

  // Independent real-time explosive smash timeline (NOT scrubbed by scroll!)
  let smashFired = false;
  let smashTimeline = null;

  const fireAutonomousSmash = () => {
    if (smashFired) return;
    smashFired = true;
    if (smashTimeline) smashTimeline.kill();

    const animProxy = { flight: 0, impact: 0, speed: 180 };
    canvas.setState({ smashPhase: 'plunging', smashFlight: 0, smashImpact: 0 });
    if (hasSpinVideo && spinVideo) spinVideo.playbackRate = 10.0;
    if (readoutEl) readoutEl.textContent = '03 · CÚ ĐẬP CẮM SÂN · 426 KM/H';

    smashTimeline = gsap.timeline();

    // 1. Blistering steep 34° smash flying in FROM OFF-SCREEN top-left straight onto court floor (0.44s real-time!)
    smashTimeline.to(
      s03Shuttle,
      {
        x: '14vw',
        y: '27vh',
        rotation: 24,
        scale: 0.86,
        duration: 0.44,
        ease: 'power2.in',
      },
      0
    );

    smashTimeline.to(
      animProxy,
      {
        flight: 1,
        speed: 426,
        duration: 0.44,
        ease: 'power2.in',
        onUpdate: () => {
          canvas.setState({ smashFlight: animProxy.flight });
          if (speedNumEl) speedNumEl.textContent = String(Math.round(animProxy.speed));
        },
      },
      0
    );

    // 2. EXACT IMPACT MOMENT (t = 0.44s): micro-shake, shockwaves, sparks & realistic bounce!
    smashTimeline.add(() => {
      canvas.setState({ smashPhase: 'impacted' });
      if (hasSpinVideo && spinVideo) spinVideo.playbackRate = 1.6;
      if (readoutEl) readoutEl.textContent = '03 · CHẠM MẶT SÂN · 426 KM/H IMPACT';
    }, 0.44);

    // Subtle cinema camera impact shock micro-shake
    smashTimeline.to(s03Stage, { x: 4, y: 5, duration: 0.04, ease: 'none' }, 0.44);
    smashTimeline.to(s03Stage, { x: -3, y: -3, duration: 0.05, ease: 'none' }, 0.48);
    smashTimeline.to(s03Stage, { x: 0, y: 0, duration: 0.08, ease: 'power2.out' }, 0.53);

    // Autonomous court-floor explosion (flash + 3 shockwave rings + 48 flying sparks over 0.92s!)
    smashTimeline.to(
      animProxy,
      {
        impact: 1,
        duration: 0.92,
        ease: 'power2.out',
        onUpdate: () => canvas.setState({ smashImpact: animProxy.impact }),
      },
      0.44
    );

    // Realistic short upward rebound off emerald PVC mat, then settle calmly
    smashTimeline.to(
      s03Shuttle,
      {
        x: '21vw',
        y: '17vh',
        rotation: -14,
        scale: 0.80,
        duration: 0.34,
        ease: 'power2.out',
      },
      0.45
    );
    smashTimeline.to(
      s03Shuttle,
      {
        x: '24vw',
        y: '23vh',
        rotation: -4,
        scale: 0.78,
        duration: 0.36,
        ease: 'bounce.out',
        onComplete: () => {
          if (hasSpinVideo && spinVideo) spinVideo.playbackRate = 0.85;
        },
      },
      0.79
    );

    // Snap minimal 3 stats into view right after impact!
    smashTimeline.fromTo(
      [s03Stat1, s03Stat2, s03Stat3],
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.36, stagger: 0.07, ease: 'power3.out' },
      0.52
    );
  };

  // Visibility & Scroll Threshold X Trigger for Scene 03
  ScrollTrigger.create({
    trigger: '#scene-03',
    start: 'top 65%',
    end: 'bottom top',
    onUpdate: (self) => {
      const p = self.progress;
      let vis = 1;
      if (p < 0.12) vis = p / 0.12;
      else if (p > 0.92) vis = Math.max(0, 1 - (p - 0.92) / 0.08);
      canvas.setState({ s03Opacity: vis });
      if (p > 0.12) canvas.setState({ s02Opacity: 0 });
    },
    onLeaveBack: () => {
      canvas.setState({ s03Opacity: 0, s03Progress: 0 });
      if (smashTimeline) smashTimeline.kill();
      smashFired = false;
      setPoisedState();
    },
  });

  // Trigger X: the exact scroll coordinate inside Scene 03 where the autonomous smash launches!
  ScrollTrigger.create({
    trigger: '#scene-03',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      canvas.setState({ s03Progress: p });

      // Cross threshold X = 0.28 going DOWN -> fire real-time autonomous smash!
      if (p >= 0.28 && !smashFired) {
        fireAutonomousSmash();
      }
      // Scroll back UP above 0.14 -> cleanly reset shuttle back to apex so it can strike again!
      if (p < 0.14 && smashFired) {
        if (smashTimeline) smashTimeline.kill();
        smashFired = false;
        setPoisedState();
        if (readoutEl) readoutEl.textContent = '03 · CÚ ĐẬP CẮM SÂN · SẴN SÀNG';
      }
    },
  });

  return { lenis };
}

async function boot() {
  const wordTokens = splitManifestoWords();
  const canvas = new VfxArenaCanvas(document.getElementById('stage-canvas'));
  canvas.start();

  // Use crisp high-res reference photo for Scene 02 (human), keep real spinning video sprite for Scene 03 (shuttlecock)
  const spinVideo = document.getElementById('s03-spin-video');
  const hasBreath = false;
  const hasSpin = await tryLoadLoopVideo(spinVideo, 'assets/videos/scene-03-spin.mp4', 2.0);

  if (hasSpin) document.getElementById('scene-03')?.classList.add('has-spin-video');

  const badge = document.getElementById('proto-mode-badge');
  if (badge) {
    badge.textContent = `PROTOTYPE · S02: SHARP PHOTO ✓ · S03: ${hasSpin ? 'SPIN SPRITE SMASH ✓' : 'STILL'}`;
  }

  const { lenis } = initScrollChoreography(canvas, wordTokens, spinVideo, hasSpin);
  initMicroInteractions(canvas, lenis);

  if (!prefersReducedMotion) {
    setTimeout(() => canvas.pluckNet(0.66, 16), 340);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
