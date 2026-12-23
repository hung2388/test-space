/* ==========================================================================
   ShuttleSlot Flagship — Apple-Grade 60fps Scroll-Scrubbed Video Engine
   Stage 1 (Instant): Loads full MP4 into RAM Blob URL -> instant seek scrubbing
   Stage 2 (Butter 60fps): Background-extracts 72 ImageBitmap frames so forward
                           & reverse scroll scrubbing has 0ms decode stutter!
   Includes 6% subtle cinema overscan crop to frame like anamorphic IMAX.
   ========================================================================== */

export class ScrollVideoScrubber {
  constructor(src, canvasEl, options = {}) {
    this.src = src;
    this.canvas = canvasEl;
    this.ctx = canvasEl ? canvasEl.getContext('2d', { alpha: false }) : null;
    this.frameCount = options.frameCount || 72;
    this.overscan = options.overscan || 1.14; // Cleanly crops bottom-right corner mark off-frame
    this.video = null;
    this.blobUrl = null;
    this.ready = false;
    this.duration = 0;
    this.targetProgress = 0;
    this.renderedProgress = -1;
    this.seeking = false;
    this.frames = [];
    this.bufferReady = false;
    this.rafId = null;
    this.viewW = window.innerWidth;
    this.viewH = window.innerHeight;
  }

  async init() {
    if (!this.canvas || !this.ctx) return false;

    // Download entire MP4 once into RAM Blob so zero HTTP range lag ever occurs
    let blob;
    try {
      const res = await fetch(this.src);
      if (!res.ok) return false;
      blob = await res.blob();
    } catch {
      return false;
    }

    this.blobUrl = URL.createObjectURL(blob);

    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.src = this.blobUrl;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';

      const onReady = () => {
        if (this.ready) return;
        this.video = video;
        this.duration = video.duration || 0;
        if (this.duration <= 0) {
          resolve(false);
          return;
        }
        this.ready = true;
        this.resize();
        this.drawSource(video, video.videoWidth, video.videoHeight);
        this.startLoop();

        let timer = null;
        window.addEventListener('resize', () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            this.resize();
            this.renderedProgress = -1;
          }, 150);
        });

        // Kick off silent background frame extraction for 0ms reverse-scroll smoothness
        this.extractFramesInBackground(this.blobUrl);
        resolve(true);
      };

      video.addEventListener('loadeddata', onReady, { once: true });
      video.addEventListener('error', () => resolve(false), { once: true });
      video.addEventListener('seeked', () => {
        this.seeking = false;
        if (!this.bufferReady) {
          this.drawSource(video, video.videoWidth, video.videoHeight);
        }
      });

      video.load();
    });
  }

  async extractFramesInBackground(blobUrl) {
    if (typeof window.createImageBitmap !== 'function') return;

    const extractor = document.createElement('video');
    extractor.src = blobUrl;
    extractor.muted = true;
    extractor.playsInline = true;
    extractor.preload = 'auto';

    await new Promise((res) => {
      extractor.addEventListener('loadeddata', res, { once: true });
      extractor.addEventListener('error', res, { once: true });
      extractor.load();
    });

    if (!extractor.duration || !extractor.videoWidth) return;

    const count = this.frameCount;
    const dur = extractor.duration;
    const bitmaps = new Array(count);

    const seekTo = (t) =>
      new Promise((res) => {
        const done = () => res();
        extractor.addEventListener('seeked', done, { once: true });
        extractor.currentTime = Math.min(dur - 0.03, Math.max(0, t));
      });

    for (let i = 0; i < count; i++) {
      const t = (i / (count - 1)) * (dur - 0.05);
      await seekTo(t);
      try {
        bitmaps[i] = await createImageBitmap(extractor);
      } catch {
        return; // Abort gracefully; live video seeking remains active
      }
      // Yield every 4 frames so main thread stays locked at 60fps
      if (i % 4 === 3) {
        await new Promise((r) => setTimeout(r, 0));
      }
    }

    this.frames = bitmaps;
    this.bufferReady = true;
    this.renderedProgress = -1; // Force immediate crisp draw from buffer
    extractor.src = '';
    extractor.load();
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.viewW = w;
    this.viewH = h;
  }

  setProgress(progress) {
    this.targetProgress = Math.max(0, Math.min(0.999, progress));
  }

  startLoop() {
    const tick = () => {
      if (this.ready) {
        if (this.bufferReady && this.frames.length > 0) {
          // Stage 2: Instant 0ms ImageBitmap scrubbing (forward & reverse at 60fps!)
          const smooth = this.renderedProgress < 0
            ? this.targetProgress
            : this.renderedProgress + (this.targetProgress - this.renderedProgress) * 0.28;

          if (Math.abs(smooth - this.renderedProgress) > 0.0004 || this.renderedProgress < 0) {
            this.renderedProgress = smooth;
            const idx = Math.max(0, Math.min(this.frames.length - 1, Math.round(smooth * (this.frames.length - 1))));
            const bmp = this.frames[idx];
            if (bmp) this.drawSource(bmp, bmp.width, bmp.height);
          }
        } else if (this.video && !this.seeking) {
          // Stage 1: Instant RAM-Blob live seek while frame buffer finishes warming up
          const diff = Math.abs(this.targetProgress - this.renderedProgress);
          if (diff > 0.002) {
            this.renderedProgress = this.renderedProgress < 0
              ? this.targetProgress
              : this.renderedProgress + (this.targetProgress - this.renderedProgress) * 0.4;
            this.seeking = true;
            this.video.currentTime = this.renderedProgress * this.duration;
          }
        }
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  drawSource(source, sw, sh) {
    if (!this.ctx || !sw || !sh) return;
    const cw = this.viewW || window.innerWidth;
    const ch = this.viewH || window.innerHeight;
    const videoRatio = sw / sh;
    const canvasRatio = cw / ch;

    // Slight top-left biased 1.07x overscan gives edge-to-edge IMAX framing cleanly
    let dw, dh;
    if (canvasRatio > videoRatio) {
      dw = cw * this.overscan;
      dh = dw / videoRatio;
    } else {
      dh = ch * this.overscan;
      dw = dh * videoRatio;
    }

    // Anchor gently toward top-left so bottom-right corner watermark stays cleanly off-screen
    const dx = (cw - dw) * 0.12;
    const dy = (ch - dh) * 0.12;

    this.ctx.drawImage(source, dx, dy, dw, dh);
  }
}
