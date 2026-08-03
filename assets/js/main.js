/* ==========================================================================
   AI Resume Builder — main.js
   Vanilla ES6. Handles: preloader, header scroll, mobile nav, counters,
   ATS score meter, typing preview, pricing toggle, FAQ, GSAP/AOS/Swiper init
   ========================================================================== */

(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------------
     Preloader
  --------------------------------------------------------------------- */
  window.addEventListener('load', () => {
    const preloader = $('#preloader');
    if (preloader) {
      setTimeout(() => preloader.classList.add('is-hidden'), 350);
    }
  });

  /* ---------------------------------------------------------------------
     Sticky header + back-to-top on scroll
  --------------------------------------------------------------------- */
  const header = $('.site-header');
  const backToTop = $('.back-to-top');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 40);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------------------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------------------- */
  const navToggle = $('.nav-toggle');
  const mainNav = $('.main-nav');
  const navOverlay = $('.nav-overlay');

  const closeNav = () => {
    mainNav?.classList.remove('is-open');
    navOverlay?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = mainNav?.classList.toggle('is-open');
    navOverlay?.classList.toggle('is-open', !!isOpen);
    navToggle.setAttribute('aria-expanded', String(!!isOpen));
    navToggle.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
  });

  navOverlay?.addEventListener('click', closeNav);
  $$('.main-nav a').forEach(a => a.addEventListener('click', closeNav));

  /* ---------------------------------------------------------------------
     Announcement bar close
  --------------------------------------------------------------------- */
  $('.close-bar')?.addEventListener('click', (e) => {
    const bar = e.currentTarget.closest('.announcement-bar');
    if (bar) {
      bar.style.height = bar.offsetHeight + 'px';
      requestAnimationFrame(() => {
        bar.style.transition = 'height .35s ease, opacity .35s ease, padding .35s ease';
        bar.style.height = '0px';
        bar.style.opacity = '0';
        bar.style.paddingTop = '0';
        bar.style.paddingBottom = '0';
      });
      setTimeout(() => bar.remove(), 400);
    }
  });

  /* ---------------------------------------------------------------------
     Animated counters (stats)
  --------------------------------------------------------------------- */
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = el.dataset.count.includes('.') ? el.dataset.count.split('.')[1].length : 0;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  $$('[data-count]').forEach(el => counterObserver.observe(el));

  /* ---------------------------------------------------------------------
     ATS Score circular meter
  --------------------------------------------------------------------- */
  const meterFill = $('.meter-fill');
  const meterNum = $('.meter-num');
  const checkBars = $$('.check-bar span');

  const atsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circumference = 691;
        const score = 94;
        const offset = circumference - (score / 100) * circumference;
        if (meterFill) meterFill.style.strokeDashoffset = offset;
        if (meterNum) animateCounter(meterNum);
        checkBars.forEach(bar => {
          const w = bar.dataset.width || '100%';
          setTimeout(() => { bar.style.width = w; }, 200);
        });
        atsObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const atsSection = $('.ats-panel');
  if (atsSection) atsObserver.observe(atsSection);

  /* ---------------------------------------------------------------------
     Live typing preview (interactive builder section)
  --------------------------------------------------------------------- */
  const typeTarget = $('.type-line');
  const typingLines = [
    'Results-driven Product Designer with 6+ years crafting delightful, data-informed experiences for SaaS teams.',
    'Led a cross-functional redesign that lifted activation by 32% and cut onboarding time in half.',
    'Skilled in Figma, design systems, and rapid prototyping for enterprise-scale products.'
  ];

  const typeLoop = () => {
    if (!typeTarget || prefersReducedMotion) {
      if (typeTarget) typeTarget.textContent = typingLines[0];
      return;
    }
    let lineIndex = 0;

    const typeLine = () => {
      const text = typingLines[lineIndex];
      let charIndex = 0;
      typeTarget.textContent = '';

      const typeChar = () => {
        if (charIndex <= text.length) {
          typeTarget.textContent = text.slice(0, charIndex);
          charIndex++;
          setTimeout(typeChar, 22);
        } else {
          setTimeout(() => {
            lineIndex = (lineIndex + 1) % typingLines.length;
            typeLine();
          }, 1800);
        }
      };
      typeChar();
    };
    typeLine();
  };

  const typeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeLoop();
        typeObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });
  if (typeTarget) typeObserver.observe(typeTarget);

  /* ---------------------------------------------------------------------
     Pricing monthly / yearly toggle
  --------------------------------------------------------------------- */
  const pricingSwitch = $('#pricingSwitch');
  const priceAmounts = $$('.price-amount');

  pricingSwitch?.addEventListener('change', () => {
    const yearly = pricingSwitch.checked;
    $('.toggle-label--monthly')?.classList.toggle('is-active', !yearly);
    $('.toggle-label--yearly')?.classList.toggle('is-active', yearly);

    priceAmounts.forEach(el => {
      const monthly = el.dataset.monthly;
      const yearlyPrice = el.dataset.yearly;
      el.textContent = yearly ? yearlyPrice : monthly;
    });
  });

  /* ---------------------------------------------------------------------
     GSAP scroll-triggered reveals
  --------------------------------------------------------------------- */
  if (window.gsap && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.reveal-up').forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: (i % 4) * 0.08,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Hero entrance sequence
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.hero-content .eyebrow', { opacity: 0, y: 16, duration: 0.6 })
      .from('.hero-content h1', { opacity: 0, y: 24, duration: 0.7 }, '-=0.35')
      .from('.hero-content .lead', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-cta-row', { opacity: 0, y: 20, duration: 0.6 }, '-=0.35')
      .from('.hero-stats .stat-item', { opacity: 0, y: 16, duration: 0.5, stagger: 0.1 }, '-=0.3')
      .from('.resume-mock', { opacity: 0, scale: 0.92, duration: 0.8 }, '-=0.5')
      .from('.float-card', { opacity: 0, y: 16, scale: 0.9, duration: 0.6, stagger: 0.12 }, '-=0.4');

    // Gentle floating parallax for hero cards
    $$('.float-card').forEach((card, i) => {
      gsap.to(card, {
        y: i % 2 === 0 ? -14 : 14,
        duration: 2.6 + i * 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    gsap.to('.blob-1', { x: 40, y: 30, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.blob-2', { x: -30, y: 40, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.blob-3', { x: 20, y: -30, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    // Workflow steps light up sequentially on scroll
    ScrollTrigger.create({
      trigger: '.workflow-timeline',
      start: 'top 70%',
      onEnter: () => {
        const steps = $$('.workflow-step');
        steps.forEach((step, i) => {
          setTimeout(() => step.classList.add('is-active'), i * 260);
        });
      },
      once: true
    });
  } else {
    // No GSAP or reduced motion: just reveal everything
    $$('.reveal-up').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('.workflow-step').forEach(el => el.classList.add('is-active'));
  }

  /* ---------------------------------------------------------------------
     AOS init (secondary reveal system for cards not using GSAP triggers)
  --------------------------------------------------------------------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: prefersReducedMotion
    });
  }

  /* ---------------------------------------------------------------------
     Swiper — testimonials
  --------------------------------------------------------------------- */
  if (window.Swiper) {
    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true,
        bulletClass: 'swiper-pagination-bullet-cs',
        bulletActiveClass: 'is-active'
      },
      navigation: {
        nextEl: '.swiper-next',
        prevEl: '.swiper-prev'
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }

  /* ---------------------------------------------------------------------
     Button ripple micro-interaction
  --------------------------------------------------------------------- */
  $$('.btn-cs').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.6;
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size / 2}px; top:${e.clientY - rect.top - size / 2}px;
        background:rgba(255,255,255,0.45); transform:scale(0); opacity:1;
        transition: transform .6s ease, opacity .6s ease;
      `;
      this.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = 'scale(1)';
        ripple.style.opacity = '0';
      });
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------------------------------------------------------------
     Video demo modal trigger (simple lightweight modal via Bootstrap)
  --------------------------------------------------------------------- */
  const demoTrigger = $('[data-demo-trigger]');
  demoTrigger?.addEventListener('click', () => {
    const modalEl = $('#demoModal');
    if (modalEl && window.bootstrap) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  });

  /* ---------------------------------------------------------------------
     Template quick-preview (updates a "live demo" label — presentational)
  --------------------------------------------------------------------- */
  $$('.template-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.dataset.template || 'Template';
      const toast = $('#templateToast');
      if (toast) {
        $('#templateToastBody').textContent = `${name} template selected — live preview loading…`;
        const bsToast = window.bootstrap ? new bootstrap.Toast(toast) : null;
        bsToast?.show();
      }
    });
  });

  /* ---------------------------------------------------------------------
     Current year in footer
  --------------------------------------------------------------------- */
  const yearEl = $('#currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
