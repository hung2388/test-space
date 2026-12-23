/* ==========================================================================
   ShuttleSlot Flagship — Deterministic Main Bootstrap (v4.0)
   Cinema Lights-On Opening · Auto Video Sprite Detection · Silent Live Data
   ========================================================================== */
import { OPEN_APP_IN_NEW_TAB, VIDEO_SPRITES, getAppUrl } from './config.js';
import { enrichLiveBrandData } from './data-bridge.js';
import { tryLoadLoopVideo } from './sprite-loader.js';
import { VfxArenaCanvas } from './canvas-engine.js';
import { initChoreography } from './scroll-choreography.js';
import { initInteractions } from './interactions.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hydrateAppLinks() {
  document.querySelectorAll('[data-app-href]').forEach((a) => {
    const rel = a.getAttribute('data-app-href');
    if (rel) a.setAttribute('href', getAppUrl(rel));
    if (OPEN_APP_IN_NEW_TAB) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

function splitS02Words() {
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

function playOpeningLightsIgnition(canvas) {
  const veil = document.getElementById('s01-bg-veil');
  // Skip opening ignition if user reloaded mid-page (EC-02) or prefers reduced motion
  if (prefersReducedMotion || window.scrollY > 40 || typeof window.gsap === 'undefined') {
    if (veil) veil.style.opacity = '0.24';
    canvas.setState({ mode: 'volumetric-lights', volumetricAlpha: 0.85, volumetricIntensity: 1.0 });
    return;
  }

  const gsap = window.gsap;
  const proxy = { vol: 0.05 };

  // Dramatic stadium lights-on ignition over real dark court photograph!
  gsap.fromTo(veil, { opacity: 0.88 }, { opacity: 0.24, duration: 1.15, ease: 'power3.out' });
  gsap.to(proxy, {
    vol: 1.0,
    duration: 1.2,
    ease: 'power2.out',
    onUpdate: () => canvas.setState({ mode: 'volumetric-lights', volumetricAlpha: proxy.vol, volumetricIntensity: 1.05 }),
  });

  gsap.fromTo(
    ['#s01-eyebrow', '#s01-h1-line1', '#s01-h1-line2', '#s01-dim-spec', '#s01-scroll-cue'],
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: 0.78, stagger: 0.11, ease: 'power3.out', delay: 0.25 }
  );
}

async function boot() {
  hydrateAppLinks();
  const wordTokens = splitS02Words();

  const canvas = new VfxArenaCanvas(document.getElementById('stage-canvas'));
  canvas.start();

  // Auto-detect verified & optional short video sprites (falls back seamlessly to HD photos!)
  const s01Video = document.getElementById('s01-lights-video');
  const spinVideo = document.getElementById('s03-spin-video');
  const matVideo = document.getElementById('s06-mat-video');
  const racketVideo = document.getElementById('s09-racket-video');
  const loungeVideo = document.getElementById('s10-lounge-video');
  const auraVideo = document.getElementById('s15-aura-video');

  const [hasS01, hasSpin, hasMat, hasRacket, hasLounge, hasAura] = await Promise.all([
    tryLoadLoopVideo(s01Video, VIDEO_SPRITES.s01Lights, 1.0),
    tryLoadLoopVideo(spinVideo, VIDEO_SPRITES.s03Spin, 6.0),
    tryLoadLoopVideo(matVideo, VIDEO_SPRITES.s06MatStep, 1.0),
    tryLoadLoopVideo(racketVideo, VIDEO_SPRITES.s09Racket, 1.0),
    tryLoadLoopVideo(loungeVideo, VIDEO_SPRITES.s10Lounge, 0.9),
    tryLoadLoopVideo(auraVideo, VIDEO_SPRITES.s15Aura, 1.0),
  ]);

  if (hasS01) document.getElementById('s01-bg')?.classList.add('has-opening-video');
  if (hasSpin) document.getElementById('scene-03')?.classList.add('has-spin-video');
  if (hasMat) document.getElementById('s06-photo-stage')?.classList.add('has-studio-video');
  if (hasRacket) document.getElementById('s09-media-frame')?.classList.add('has-studio-video');
  if (hasLounge) document.getElementById('s10-media-frame')?.classList.add('has-studio-video');
  if (hasAura) document.getElementById('scene-15')?.classList.add('has-aura-video');

  const { lenis, scrollToSection, scrollToTop } = initChoreography(canvas, {
    wordTokens,
    spinVideo,
    hasSpinVideo: hasSpin,
  });

  initInteractions({ lenis, canvas, scrollToSection, scrollToTop });
  playOpeningLightsIgnition(canvas);

  enrichLiveBrandData();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
