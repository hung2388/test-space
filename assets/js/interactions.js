/* ==========================================================================
   ShuttleSlot Flagship — Micro-Interactions & Corporate Partner Modal (v4.0)
   Zero native browser dialogs · Optical Photo Pins · Realistic Glare Compare
   ========================================================================== */
import { applyVenueToS13 } from './scroll-choreography.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initInteractions({ lenis, canvas, scrollToSection, scrollToTop }) {
  // 1. Header anchor smooth scroll & Back to top
  document.querySelectorAll('[data-scroll-target]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.dataset.scrollTarget;
      if (target) {
        e.preventDefault();
        scrollToSection(target);
      }
    });
  });

  document.getElementById('back-to-top')?.addEventListener('click', () => scrollToTop());

  // 2. Pointer parallax & Scene 02 elastic net pluck
  let lastY = window.innerHeight * 0.5;
  const s02Beam = document.getElementById('s02-beam');

  window.addEventListener(
    'pointermove',
    (e) => {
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
    },
    { passive: true }
  );

  // 3. Scene 06 Optical Surface Pins synced with 3 cards
  const surfacePins = document.querySelectorAll('[data-surface-pin]');
  const surfaceSpecs = document.querySelectorAll('[data-surface-spec]');
  const selectSurface = (id) => {
    surfacePins.forEach((p) => p.classList.toggle('is-active', p.dataset.surfacePin === id));
    surfaceSpecs.forEach((s) => s.classList.toggle('is-active', s.dataset.surfaceSpec === id));
  };
  surfacePins.forEach((p) => {
    p.addEventListener('mouseenter', () => selectSurface(p.dataset.surfacePin));
    p.addEventListener('click', () => selectSurface(p.dataset.surfacePin));
  });
  surfaceSpecs.forEach((s) => {
    s.addEventListener('mouseenter', () => selectSurface(s.dataset.surfaceSpec));
    s.addEventListener('click', () => selectSurface(s.dataset.surfaceSpec));
  });

  // 4. Scene 07 Real Ceiling Photo Glare Compare Toggle
  const lightBtns = document.querySelectorAll('[data-light-mode]');
  const s07Stage = document.getElementById('s07-photo-stage');
  lightBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOrdinary = btn.dataset.lightMode === 'ordinary';
      lightBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      s07Stage?.classList.toggle('is-ordinary', isOrdinary);
    });
  });

  // 5. Scene 08 Interactive Hotspots
  const hotspotWraps = document.querySelectorAll('.hotspot-wrap');
  hotspotWraps.forEach((wrap) => {
    const btn = wrap.querySelector('.hotspot-btn');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('is-open');
      hotspotWraps.forEach((h) => h.classList.remove('is-open'));
      if (willOpen) wrap.classList.add('is-open');
    });
  });
  document.addEventListener('click', () => {
    hotspotWraps.forEach((h) => h.classList.remove('is-open'));
  });

  // 6. Scene 10 Lounge Focal Crop Tags
  const loungeTags = document.querySelectorAll('[data-lounge-focus]');
  const loungeImg = document.getElementById('s10-media-img');
  const loungeCaption = document.getElementById('s10-caption');
  loungeTags.forEach((tag) => {
    tag.addEventListener('click', () => {
      loungeTags.forEach((t) => t.classList.remove('is-active'));
      tag.classList.add('is-active');
      if (loungeImg && tag.dataset.loungePos) {
        loungeImg.style.objectPosition = tag.dataset.loungePos;
        loungeImg.style.transform = 'scale(1.06)';
      }
      if (loungeCaption && tag.dataset.loungeCaption) {
        loungeCaption.textContent = tag.dataset.loungeCaption;
      }
    });
  });

  // 7. Scene 13 Venue Switcher (Bách Khoa <-> Cầu Giấy Real Photos)
  document.querySelectorAll('[data-venue-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyVenueToS13(btn.dataset.venueSwitch);
    });
  });

  // 8. Scene 15 3D Metallic Card Tilt + Specular Glare
  document.querySelectorAll('.tier-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion || window.innerWidth <= 900) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 14;
      const rotX = (0.5 - py) * 14;
      card.style.setProperty('--mouse-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--mouse-y', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // 9. Magnetic CTA Buttons
  document.querySelectorAll('.btn-magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const r = btn.getBoundingClientRect();
      const rx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const ry = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      btn.style.transform = `translate3d(${(rx * 8).toFixed(1)}px, ${(ry * 6).toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });

  // 10. Corporate Partner Modal (`#partner-modal`) + Inline Validation
  initPartnerModal(lenis);
}

function initPartnerModal(lenis) {
  const modal = document.getElementById('partner-modal');
  const form = document.getElementById('partner-form');
  const successBox = document.getElementById('partner-success');
  const refCode = document.getElementById('partner-ref-code');
  const closeBtn = document.getElementById('partner-modal-close');
  const successClose = document.getElementById('partner-success-close');
  let openerEl = null;

  if (!modal || !form) return;

  const clearErrors = () => {
    form.querySelectorAll('.field-error').forEach((e) => (e.textContent = ''));
    form.querySelectorAll('.form-input').forEach((i) => i.classList.remove('is-invalid'));
  };

  const setError = (fieldName, msg) => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    const err = document.getElementById(`err-${fieldName}`);
    if (input) input.classList.add('is-invalid');
    if (err) err.textContent = msg;
  };

  const openModal = (trigger) => {
    openerEl = trigger || document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    if (lenis) lenis.stop();
    document.getElementById('partner-name')?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    setTimeout(() => {
      modal.hidden = true;
      form.style.display = '';
      successBox?.classList.remove('is-visible');
      form.reset();
      clearErrors();
    }, 260);
    if (lenis) lenis.start();
    if (openerEl && typeof openerEl.focus === 'function') openerEl.focus();
  };

  document.querySelectorAll('[data-open-partner-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  closeBtn?.addEventListener('click', closeModal);
  successClose?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const data = new FormData(form);
    const fullName = String(data.get('fullName') || '').trim();
    const contact = String(data.get('contact') || '').trim();
    const topic = String(data.get('topic') || '').trim();
    const message = String(data.get('message') || '').trim();

    let firstInvalid = null;

    if (fullName.length < 2) {
      setError('fullName', 'Vui lòng nhập họ tên hoặc tên đơn vị (tối thiểu 2 ký tự).');
      firstInvalid = firstInvalid || form.querySelector('[name="fullName"]');
    }

    const compactPhone = contact.replace(/[\s.-]/g, '');
    const isPhone = /^0\d{8,10}$/.test(compactPhone);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!isPhone && !isEmail) {
      setError('contact', 'Vui lòng nhập Số điện thoại hoặc Email hợp lệ để chúng tôi liên hệ.');
      firstInvalid = firstInvalid || form.querySelector('[name="contact"]');
    }

    if (!['tournament', 'corporate_club', 'venue_partnership', 'sponsorship'].includes(topic)) {
      setError('topic', 'Vui lòng chọn nội dung quan tâm.');
      firstInvalid = firstInvalid || form.querySelector('[name="topic"]');
    }

    if (message.length > 500) {
      setError('message', 'Ghi chú tối đa 500 ký tự.');
      firstInvalid = firstInvalid || form.querySelector('[name="message"]');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const code = `SS-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (refCode) refCode.textContent = code;
    form.style.display = 'none';
    successBox?.classList.add('is-visible');
  });
}
