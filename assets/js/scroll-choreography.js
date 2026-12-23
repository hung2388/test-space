/* ==========================================================================
   ShuttleSlot Flagship — 16-Scene Cinema Scroll Choreography (v4.0)
   Zero Coded Figures · Seamless S01 -> S02 -> S03 · Real 3-Photo Day->Night
   ========================================================================== */
import { VENUES, getAppUrl } from './config.js';
import { setSpriteSpeed } from './sprite-loader.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function lerpColor(hexA, hexB, t) {
  const clamp = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * clamp);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * clamp);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * clamp);
  return `rgb(${r}, ${g}, ${bl})`;
}

function setHeaderTheme(theme) {
  const header = document.getElementById('site-header');
  if (header && header.dataset.theme !== theme) {
    header.dataset.theme = theme;
  }
  document.body.classList.toggle('theme-light-mode', theme === 'light');
}

function setActiveNav(group) {
  document.querySelectorAll('.header-nav__link').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.navGroup === group);
  });
}

export function applyVenueToS13(venueId) {
  const v = VENUES.find((item) => item.id === venueId) || VENUES[0];
  const coords = document.getElementById('s13-coords');
  const gpsBadge = document.getElementById('s13-gps-badge');
  const name = document.getElementById('s13-name');
  const dist = document.getElementById('s13-district');
  const courts = document.getElementById('s13-courts');
  const hours = document.getElementById('s13-hours');
  const highlight = document.getElementById('s13-highlight');
  const link = document.getElementById('s13-book-link');

  if (coords) coords.textContent = v.coords;
  if (gpsBadge) gpsBadge.textContent = `HÀ NỘI · ${v.coords}`;
  if (name) name.textContent = v.name;
  if (dist) dist.textContent = v.district;
  if (courts) courts.textContent = `${String(v.courtsTotal).padStart(2, '0')} SÂN (${v.breakdown})`;
  if (hours) hours.textContent = `${v.hoursWeekday} · ${v.hoursWeekend}`;
  if (highlight) highlight.textContent = v.highlight;
  if (link) link.href = getAppUrl(v.bookingPath);

  document.getElementById('s13-photo-hbt')?.classList.toggle('is-active', v.id === 'hn-hbt');
  document.getElementById('s13-photo-cg')?.classList.toggle('is-active', v.id === 'hn-cg');

  document.querySelectorAll('[data-venue-switch]').forEach((btn) => {
    const active = btn.dataset.venueSwitch === v.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

export function initChoreography(canvas, { wordTokens, spinVideo, hasSpinVideo }) {
  const debugState = {
    activeScene: 1,
    headerTheme: 'dark',
    canvasMode: 'volumetric-lights',
    reducedMotion: prefersReducedMotion,
    sceneCount: document.querySelectorAll('section.scene').length,
  };
  window.__SHUTTLESLOT_DEBUG__ = debugState;

  const hasMotionLibs = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (prefersReducedMotion || !hasMotionLibs) {
    canvas.setState({ mode: 'volumetric-lights', volumetricAlpha: 0.6 });
    return {
      lenis: null,
      scrollToSection: (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' }),
      scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    };
  }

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

  const header = document.getElementById('site-header');
  const setGlobalBg = (hex) => {
    document.body.style.backgroundColor = hex;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    },
    { passive: true }
  );

  /* === SCENE 01 — REAL DARK ARENA OPENING + VOLUMETRIC IGNITION (180vh) === */
  const tl01 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-01',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        debugState.activeScene = 1;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'volumetric-lights';
        setHeaderTheme('dark');
        setActiveNav('spirit');
        setGlobalBg('#05080f');
        canvas.setState({
          mode: 'volumetric-lights',
          volumetricAlpha: Math.max(0.15, 1 - p * 0.75),
          volumetricIntensity: 1.05 - p * 0.3,
          s02Opacity: 0,
          s03Opacity: 0,
          auraOpacity: 0,
        });
      },
    },
  });
  tl01.to('#s01-scroll-cue', { opacity: 0, y: 18, duration: 0.16, ease: 'none' }, 0);
  tl01.fromTo('#s01-bg-img', { scale: 1.00 }, { scale: 1.12, duration: 0.95, ease: 'none' }, 0);
  tl01.to('#s01-h1-line1', { x: -28, opacity: 0, duration: 0.52, ease: 'power1.in' }, 0.20);
  tl01.to('#s01-h1-line2', { x: 28, opacity: 0, duration: 0.52, ease: 'power1.in' }, 0.20);
  tl01.to(['#s01-eyebrow', '#s01-dim-spec'], { opacity: 0, y: -16, duration: 0.4, ease: 'none' }, 0.16);
  tl01.to('#s01-bg-veil', { opacity: 0.92, duration: 0.28, ease: 'power1.in' }, 0.72);

  /* === SCENE 02 — SHARP SILHOUETTE + ELASTIC NET (185vh · Gold Standard ✓) === */
  const tl02 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-02',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        const p = self.progress;
        debugState.activeScene = 2;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'elastic-net';
        setHeaderTheme('dark');
        setActiveNav('spirit');
        setGlobalBg('#05080f');
        canvas.setState({
          mode: 'elastic-net',
          volumetricAlpha: 0,
          s02Opacity: p > 0.90 ? Math.max(0, 1 - (p - 0.90) / 0.10) : 1,
          s03Opacity: 0,
        });
      },
      onLeaveBack: () => canvas.setState({ s02Opacity: 0 }),
    },
  });
  tl02.fromTo('#s02-bg-img', { x: 14, opacity: 0.96 }, { x: 0, opacity: 1, duration: 0.42, ease: 'power2.out' }, 0);
  if (wordTokens.length > 0) {
    tl02.to(wordTokens, { opacity: 1, y: 0, duration: 0.08, stagger: { each: 0.34 / wordTokens.length, from: 'start' }, ease: 'power2.out' }, 0.04);
  }
  tl02.to('#s02-copy', { opacity: 0.08, y: -22, duration: 0.18, ease: 'power1.in' }, 0.78);
  tl02.to(['#s02-bg-img', '#s02-net-marker'], { opacity: 0.14, duration: 0.18, ease: 'none' }, 0.82);

  /* === SCENE 03 — TRIGGER-X OFF-SCREEN 426 KM/H SMASH (175vh · Gold Standard ✓) === */
  const s03Stage = document.querySelector('#scene-03 .scene__stage');
  const s03Shuttle = document.getElementById('s03-shuttle');
  const speedNumEl = document.getElementById('s03-speed-num');
  const s03Stats = ['#s03-stat-1', '#s03-stat-2', '#s03-stat-3'];

  const setPoisedS03 = () => {
    gsap.killTweensOf([s03Shuttle, s03Stage, ...s03Stats]);
    gsap.set(s03Stage, { x: 0, y: 0 });
    gsap.set(s03Shuttle, { x: '-78vw', y: '-68vh', rotation: 16, scale: 0.88, opacity: 1 });
    gsap.set(s03Stats, { opacity: 0, y: 18 });
    if (speedNumEl) speedNumEl.textContent = '000';
    if (hasSpinVideo) setSpriteSpeed(spinVideo, 6.0);
    canvas.setState({ smashPhase: 'ready', smashFlight: 0, smashImpact: 0 });
  };
  setPoisedS03();

  let smashFired = false;
  let smashTl = null;

  const fireSmashS03 = () => {
    if (smashFired) return;
    smashFired = true;
    if (smashTl) smashTl.kill();

    const proxy = { flight: 0, impact: 0, speed: 180 };
    canvas.setState({ smashPhase: 'plunging', smashFlight: 0, smashImpact: 0 });
    if (hasSpinVideo) setSpriteSpeed(spinVideo, 10.0);

    smashTl = gsap.timeline();
    smashTl.to(s03Shuttle, { x: '14vw', y: '27vh', rotation: 24, scale: 0.86, duration: 0.44, ease: 'power2.in' }, 0);
    smashTl.to(
      proxy,
      {
        flight: 1,
        speed: 426,
        duration: 0.44,
        ease: 'power2.in',
        onUpdate: () => {
          canvas.setState({ smashFlight: proxy.flight });
          if (speedNumEl) speedNumEl.textContent = String(Math.round(proxy.speed));
        },
      },
      0
    );
    smashTl.add(() => {
      canvas.setState({ smashPhase: 'impacted' });
      if (hasSpinVideo) setSpriteSpeed(spinVideo, 1.6);
    }, 0.44);
    smashTl.to(s03Stage, { x: 4, y: 5, duration: 0.04, ease: 'none' }, 0.44);
    smashTl.to(s03Stage, { x: -3, y: -3, duration: 0.05, ease: 'none' }, 0.48);
    smashTl.to(s03Stage, { x: 0, y: 0, duration: 0.08, ease: 'power2.out' }, 0.53);
    smashTl.to(proxy, { impact: 1, duration: 0.92, ease: 'power2.out', onUpdate: () => canvas.setState({ smashImpact: proxy.impact }) }, 0.44);
    smashTl.to(s03Shuttle, { x: '21vw', y: '17vh', rotation: -14, scale: 0.80, duration: 0.34, ease: 'power2.out' }, 0.45);
    smashTl.to(
      s03Shuttle,
      {
        x: '24vw',
        y: '23vh',
        rotation: -4,
        scale: 0.78,
        duration: 0.36,
        ease: 'bounce.out',
        onComplete: () => {
          if (hasSpinVideo) setSpriteSpeed(spinVideo, 0.85);
        },
      },
      0.79
    );
    smashTl.fromTo(s03Stats, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.36, stagger: 0.07, ease: 'power3.out' }, 0.52);
  };

  ScrollTrigger.create({
    trigger: '#scene-03',
    start: 'top 65%',
    end: 'bottom top',
    onUpdate: (self) => {
      const p = self.progress;
      let vis = 1;
      if (p < 0.12) vis = p / 0.12;
      else if (p > 0.90) vis = Math.max(0, 1 - (p - 0.90) / 0.10);
      canvas.setState({ mode: 'smash-impact', s03Opacity: vis, s02Opacity: 0, volumetricAlpha: 0 });
    },
    onLeave: () => canvas.setState({ s03Opacity: 0 }),
    onLeaveBack: () => {
      canvas.setState({ s03Opacity: 0, s03Progress: 0 });
      if (smashTl) smashTl.kill();
      smashFired = false;
      setPoisedS03();
    },
  });

  ScrollTrigger.create({
    trigger: '#scene-03',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      debugState.activeScene = 3;
      debugState.headerTheme = 'dark';
      debugState.canvasMode = 'smash-impact';
      setHeaderTheme('dark');
      setActiveNav('spirit');
      setGlobalBg('#060c14');
      canvas.setState({ s03Progress: p });
      if (p >= 0.28 && !smashFired) fireSmashS03();
      if (p < 0.14 && smashFired) {
        if (smashTl) smashTl.kill();
        smashFired = false;
        setPoisedS03();
      }
    },
  });

  /* === SCENE 04 — BRAND SCALE OVER REAL ARCHITECTURAL HALL (190vh) === */
  const tl04 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-04',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: () => {
        debugState.activeScene = 4;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'volumetric-lights';
        setHeaderTheme('dark');
        setActiveNav('spirit');
        setGlobalBg('#071117');
        canvas.setState({ mode: 'volumetric-lights', volumetricAlpha: 0.35, volumetricIntensity: 0.7, s03Opacity: 0 });
      },
    },
  });
  tl04.fromTo('#s04-bg-img', { scale: 1.08 }, { scale: 1.0, duration: 0.95, ease: 'none' }, 0);
  tl04.fromTo('#s04-head', { opacity: 0.25, y: 26 }, { opacity: 1, y: 0, duration: 0.26 }, 0);
  tl04.fromTo('#s04-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.32 }, 0.10);
  tl04.fromTo(['#s04-metric-1', '#s04-metric-2', '#s04-metric-3', '#s04-metric-4'], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.06 }, 0.18);

  /* === SCENE 05 — DARK-TO-LIGHT PORTAL (195vh) === */
  const tl05 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-05',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        const theme = p >= 0.40 ? 'light' : 'dark';
        debugState.activeScene = 5;
        debugState.headerTheme = theme;
        debugState.canvasMode = 'none';
        setHeaderTheme(theme);
        setActiveNav('arena');
        setGlobalBg(lerpColor('#071117', '#f4f7f5', Math.min(1, p / 0.45)));
        canvas.setState({ volumetricAlpha: 0 });
      },
    },
  });
  tl05.fromTo('#s05-portal-frame', { clipPath: 'inset(22% 26% 22% 26% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.45, ease: 'power2.out' }, 0);
  tl05.fromTo('#s05-portal-img', { scale: 1.08 }, { scale: 1.0, duration: 0.65, ease: 'none' }, 0);
  tl05.fromTo('#s05-copy', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.28 }, 0.36);
  tl05.to('#s05-portal-frame', { clipPath: 'inset(4% 4% 6% 4% round 24px)', duration: 0.20 }, 0.80);

  /* === SCENE 06 — REAL COURT MAT PHOTO + OPTICAL PINS (180vh · Zero Coded Rectangles!) === */
  const s06Specs = document.querySelectorAll('[data-surface-spec]');
  const s06Pins = document.querySelectorAll('[data-surface-pin]');

  const tl06 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-06',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        debugState.activeScene = 6;
        debugState.headerTheme = 'light';
        debugState.canvasMode = 'none';
        setHeaderTheme('light');
        setActiveNav('arena');
        setGlobalBg('#f4f7f5');
        canvas.setState({ volumetricAlpha: 0 });

        const activePin = p < 0.38 ? '1' : p < 0.70 ? '2' : '3';
        s06Specs.forEach((el) => el.classList.toggle('is-active', el.dataset.surfaceSpec === activePin));
        s06Pins.forEach((el) => el.classList.toggle('is-active', el.dataset.surfacePin === activePin));
      },
    },
  });
  tl06.fromTo('#s06-mat-img', { scale: 1.28 }, { scale: 1.18, duration: 0.9, ease: 'none' }, 0);

  /* === SCENE 07 — REAL CEILING PHOTO + GLARE & AIRFLOW OVERLAY (175vh · Zero Coded Box!) === */
  const s07PhaseA = document.getElementById('s07-phase-a');
  const s07PhaseB = document.getElementById('s07-phase-b');
  const s07AirOverlay = document.getElementById('s07-airflow-overlay');

  ScrollTrigger.create({
    trigger: '#scene-07',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      debugState.activeScene = 7;
      debugState.headerTheme = 'light';
      debugState.canvasMode = 'none';
      setHeaderTheme('light');
      setActiveNav('arena');
      setGlobalBg('#f4f7f5');

      const isAirPhase = p >= 0.48;
      s07PhaseA?.classList.toggle('is-visible', !isAirPhase);
      s07PhaseB?.classList.toggle('is-visible', isAirPhase);
      s07AirOverlay?.classList.toggle('is-visible', isAirPhase);
    },
  });

  /* === SCENE 08 — HORIZONTAL COURT TIERS GALLERY (190vh) === */
  const s08Track = document.getElementById('s08-track');
  let lastHotspotCloseProgress = 0;

  ScrollTrigger.create({
    trigger: '#scene-08',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.5,
    onUpdate: (self) => {
      const p = self.progress;
      debugState.activeScene = 8;
      debugState.headerTheme = 'light';
      debugState.canvasMode = 'none';
      setHeaderTheme('light');
      setActiveNav('arena');
      setGlobalBg('#edf2ef');

      if (Math.abs(p - lastHotspotCloseProgress) > 0.08) {
        document.querySelectorAll('.hotspot-wrap.is-open').forEach((h) => h.classList.remove('is-open'));
        lastHotspotCloseProgress = p;
      }

      if (window.innerWidth > 900 && s08Track) {
        const maxShift = Math.max(0, s08Track.scrollWidth - window.innerWidth);
        const shiftT = Math.max(0, Math.min(1, (p - 0.05) / 0.88));
        gsap.set(s08Track, { x: -maxShift * shiftT });
      } else if (s08Track) {
        gsap.set(s08Track, { x: 0 });
      }
    },
  });

  /* === SCENE 09 — STUDIO GEAR VIDEO + TRIGGER-X GLINT (180vh) === */
  let s09GlintFired = false;
  const s09Glint = document.getElementById('s09-glint-line');

  const tl09 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-09',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        const p = self.progress;
        debugState.activeScene = 9;
        debugState.headerTheme = 'light';
        debugState.canvasMode = 'none';
        setHeaderTheme('light');
        setActiveNav('gear');
        setGlobalBg('#f6f7f4');

        if (p >= 0.30 && !s09GlintFired && s09Glint) {
          s09GlintFired = true;
          gsap.fromTo(s09Glint, { x: '-120%' }, { x: '130%', duration: 0.72, ease: 'power3.inOut' });
        } else if (p < 0.14) {
          s09GlintFired = false;
        }
      },
    },
  });
  tl09.fromTo(['#s09-item-1', '#s09-item-2', '#s09-item-3'], { opacity: 0.25, y: 20 }, { opacity: 1, y: 0, duration: 0.28, stagger: 0.12 }, 0.10);

  /* === SCENE 10 — COURT-SIDE LOUNGE (170vh) === */
  ScrollTrigger.create({
    trigger: '#scene-10',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    onUpdate: () => {
      debugState.activeScene = 10;
      debugState.headerTheme = 'light';
      debugState.canvasMode = 'none';
      setHeaderTheme('light');
      setActiveNav('gear');
      setGlobalBg('#f6f7f4');
      canvas.setState({ volumetricAlpha: 0 });
    },
  });

  /* === SCENE 11 — 05:00 TO 23:00 REAL 3-PHOTO CROSS-DISSOLVE (185vh) === */
  const s11Clock = document.getElementById('s11-clock');
  const s11Period = document.getElementById('s11-period');
  const s11Desc = document.getElementById('s11-desc');
  const s11Wrap = document.getElementById('s11-wrap');
  const s11Scrim = document.getElementById('s11-scrim');
  const imgMorning = document.getElementById('s11-img-morning');
  const imgDusk = document.getElementById('s11-img-dusk');
  const imgNight = document.getElementById('s11-img-night');

  ScrollTrigger.create({
    trigger: '#scene-11',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    onUpdate: (self) => {
      const p = self.progress;
      debugState.activeScene = 11;
      const isNight = p >= 0.52;
      debugState.headerTheme = isNight ? 'dark' : 'light';
      debugState.canvasMode = 'volumetric-lights';
      setHeaderTheme(isNight ? 'dark' : 'light');
      setActiveNav('gear');
      s11Wrap?.classList.toggle('is-day', !isNight);
      s11Scrim?.classList.toggle('is-night', isNight);

      // Smooth 3-photo cross-dissolve: Morning -> Warm Dusk -> Electric Night
      const duskA = p < 0.25 ? 0 : p < 0.55 ? (p - 0.25) / 0.30 : Math.max(0, 1 - (p - 0.55) / 0.22);
      const nightA = p < 0.48 ? 0 : Math.min(1, (p - 0.48) / 0.28);
      if (imgMorning) imgMorning.style.opacity = String(Math.max(0, 1 - duskA - nightA));
      if (imgDusk) imgDusk.style.opacity = String(duskA);
      if (imgNight) imgNight.style.opacity = String(nightA);

      setGlobalBg(isNight ? '#0a121c' : '#f4f7f5');
      canvas.setState({ volumetricAlpha: nightA * 0.45, volumetricIntensity: 0.85 });

      const totalMinutes = 5 * 60 + Math.round(p * 36) * 30;
      const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
      const mm = String(totalMinutes % 60).padStart(2, '0');
      if (s11Clock) s11Clock.textContent = `${hh}:${mm}`;

      if (p < 0.25) {
        if (s11Period) s11Period.textContent = 'BÌNH MINH TỈNH THỨC';
        if (s11Desc) s11Desc.textContent = 'Những đường cầu đầu tiên đánh thức cả thành phố.';
      } else if (p < 0.50) {
        if (s11Period) s11Period.textContent = 'NHỊP GIỮA NGÀY';
        if (s11Desc) s11Desc.textContent = 'Tái tạo năng lượng nhanh gọn giữa guồng quay công việc.';
      } else if (p < 0.82) {
        if (s11Period) s11Period.textContent = 'GIỜ VÀNG CLB RỰC LỬA';
        if (s11Desc) s11Desc.textContent = 'Hàng trăm tay vợt hội ngộ cho những trận đôi kịch tính.';
      } else {
        if (s11Period) s11Period.textContent = 'PHA CẦU CUỐI NGÀY';
        if (s11Desc) s11Desc.textContent = 'Khép lại một ngày trọn vẹn mồ hôi và nụ cười.';
      }
    },
  });

  /* === SCENE 12 — SPORT HOSPITALITY OVER REAL VIP LOUNGE (180vh) === */
  const tl12 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-12',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: () => {
        debugState.activeScene = 12;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'none';
        setHeaderTheme('dark');
        setActiveNav('gear');
        setGlobalBg('#0a121c');
        canvas.setState({ volumetricAlpha: 0 });
      },
    },
  });
  tl12.fromTo(['#s12-card-1', '#s12-card-2', '#s12-card-3', '#s12-card-4'], { opacity: 0.22, y: 24 }, { opacity: 1, y: 0, duration: 0.25, stagger: 0.12 }, 0.12);

  /* === SCENE 13 & 14 — REAL FLAGSHIP GALLERY (190vh + 175vh · Zero Coded Map!) === */
  let currentS13Venue = 'hn-hbt';

  ScrollTrigger.create({
    trigger: '#scene-13',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    onUpdate: (self) => {
      const p = self.progress;
      debugState.activeScene = 13;
      debugState.headerTheme = 'dark';
      debugState.canvasMode = 'none';
      setHeaderTheme('dark');
      setActiveNav('network');
      setGlobalBg('#060e14');
      canvas.setState({ volumetricAlpha: 0, auraOpacity: 0 });

      const nextVenue = p < 0.50 ? 'hn-hbt' : 'hn-cg';
      if (nextVenue !== currentS13Venue) {
        currentS13Venue = nextVenue;
        applyVenueToS13(nextVenue);
      }
    },
  });

  ScrollTrigger.create({
    trigger: '#scene-14',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.45,
    onUpdate: () => {
      debugState.activeScene = 14;
      debugState.headerTheme = 'dark';
      debugState.canvasMode = 'none';
      setHeaderTheme('dark');
      setActiveNav('network');
      setGlobalBg('#060e14');
      canvas.setState({ volumetricAlpha: 0, auraOpacity: 0 });
    },
  });

  /* === SCENE 15 — 4 METALLIC CARDS OVER DARK ARENA + BOKEH (185vh) === */
  const tierCards = document.querySelectorAll('#s15-tiers .tier-card');
  const tl15 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-15',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: () => {
        debugState.activeScene = 15;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'prestige-bokeh';
        setHeaderTheme('dark');
        setActiveNav('network');
        setGlobalBg('#070e12');
        canvas.setState({ mode: 'prestige-bokeh', auraOpacity: 1, volumetricAlpha: 0 });
      },
      onLeave: () => canvas.setState({ auraOpacity: 0 }),
      onLeaveBack: () => canvas.setState({ auraOpacity: 0 }),
    },
  });
  tl15.fromTo(
    tierCards,
    { y: 34, opacity: 0.18, rotation: (i) => (i - 1.5) * 6, x: (i) => (1.5 - i) * 32 },
    { y: 0, opacity: 1, rotation: 0, x: 0, duration: 0.42, stagger: 0.05, ease: 'power2.out' },
    0.04
  );
  tl15.fromTo('#s15-quotes .quote-card', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.28, stagger: 0.07 }, 0.48);

  /* === SCENE 16 — REAL ILLUMINATED COURT FINALE + FOOTER (180vh) === */
  const tl16 = gsap.timeline({
    scrollTrigger: {
      trigger: '#scene-16',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        const p = self.progress;
        debugState.activeScene = 16;
        debugState.headerTheme = 'dark';
        debugState.canvasMode = 'volumetric-lights';
        setHeaderTheme('dark');
        setActiveNav('network');
        setGlobalBg('#05080f');
        canvas.setState({
          mode: 'volumetric-lights',
          volumetricAlpha: 0.45 + p * 0.45,
          volumetricIntensity: 0.95,
          auraOpacity: 0,
        });
      },
    },
  });
  tl16.fromTo('#s16-bg-img', { scale: 1.08 }, { scale: 1.00, duration: 0.72, ease: 'none' }, 0);
  tl16.fromTo('#s16-center', { opacity: 0.25, y: 26 }, { opacity: 1, y: 0, duration: 0.36 }, 0.08);
  tl16.fromTo('#site-footer', { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.26 }, 0.68);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
  });

  return {
    lenis,
    scrollToSection: (sel) => {
      const target = document.querySelector(sel);
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { duration: 1.4 });
      else target.scrollIntoView({ behavior: 'smooth' });
    },
    scrollToTop: () => {
      if (lenis) lenis.scrollTo(0, { duration: 2.0 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  };
}
