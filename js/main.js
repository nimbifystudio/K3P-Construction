/* =============================================================
   K3P CONSTRUCTION — MAIN JS (v2)
   Fixes:
   1. Header: transparent on hero pages, frosted-white on scroll
   2. Hero-mode: nav text white until scroll
   3. Mobile nav: fully working drawer with close button + ESC
   4. Active nav links auto-detected from URL
   5. Scroll reveal animations
   6. Stats count-up animation
   7. Project filter buttons
   8. Image error → placeholder fallback
   9. Contact form front-end feedback
   ============================================================= */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     Wait for components.js to inject header, then init everything
  ───────────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {

    /* Small delay ensures header DOM is fully injected */
    requestAnimationFrame(function () {
      initHeader();
      initMobileNav();
      initActiveLinks();
      initScrollReveal();
      initCountUp();
      initProjectFilters();
      initImageFallbacks();
      initContactForm();
    });
  });

  /* ── 1. HEADER: scroll + hero-mode ─────────────────────────── */
  function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    /* Pages that have a full hero image — header starts transparent with white text */
    const heroPagesPatterns = ['index.html', 'about.html', 'services.html',
                               'projects.html', 'contact.html', 'project-detail.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const isHeroPage  = heroPagesPatterns.some(p => currentPage === p || currentPage === '');

    if (isHeroPage) {
      header.classList.add('hero-mode');
    }

    function handleScroll() {
      const scrolled = window.scrollY > 50;
      header.classList.toggle('scrolled', scrolled);
      /* Once scrolled, hero-mode styling is overridden by .scrolled styles in CSS */
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); /* Run once on load */
  }

  /* ── 2 & 3. MOBILE NAV ──────────────────────────────────────── */
  function initMobileNav() {
    /* Components.js injects the header, so we query after it's in the DOM */
    const toggle    = document.querySelector('.nav-toggle');
    const drawer    = document.querySelector('.nav-mobile');
    const closeBtn  = document.querySelector('.nav-mobile-close');

    if (!toggle || !drawer) return;

    function openMenu() {
      toggle.classList.add('open');
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      toggle.classList.remove('open');
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      const isOpen = drawer.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    /* Close button inside drawer */
    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    /* Close when a nav link inside the drawer is clicked */
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    /* ESC key closes menu */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    /* Click outside the drawer (on the overlay) closes it */
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeMenu();
    });
  }

  /* ── 4. ACTIVE NAV LINKS ────────────────────────────────────── */
  function initActiveLinks() {
    const rawPage   = window.location.pathname.split('/').pop();
    const currentPage = rawPage === '' ? 'index.html' : rawPage;

    document.querySelectorAll('.nav-links a, .nav-mobile-links a').forEach(function (link) {
      const href = link.getAttribute('href') || '';
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  }

  /* ── 5. SCROLL REVEAL ───────────────────────────────────────── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      /* Fallback for older browsers */
      elements.forEach(function (el) { el.classList.add('revealed'); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ── 6. STATS COUNT-UP ──────────────────────────────────────── */
  function initCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    /* Parse numeric value and suffix from text like "200+", "12+", "98%", "5★" */
    function parseStatText(text) {
      const match = text.match(/^([\d.]+)(.*)$/);
      if (!match) return null;
      return {
        target: parseFloat(match[1]),
        suffix: match[2].trim(),
        isDecimal: match[1].includes('.')
      };
    }

    function animateCount(el, target, suffix, isDecimal) {
      const duration = 1800; /* ms */
      const start    = performance.now();

      function step(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        /* Ease-out cubic */
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = eased * target;

        el.textContent = (isDecimal
          ? current.toFixed(1)
          : Math.floor(current).toString()
        ) + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix; /* Ensure exact end value */
        }
      }

      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const el   = entry.target;
          const data = parseStatText(el.textContent.trim());
          if (!data) return;

          animateCount(el, data.target, data.suffix, data.isDecimal);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (el) { observer.observe(el); });
  }

  /* ── 7. PROJECT FILTERS (projects.html) ──────────────────────── */
  function initProjectFilters() {
    const filterBtns   = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(function (card) {
          const category = card.getAttribute('data-category') || '';
          const show     = filter === 'all' || category === filter;

          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity         = show ? '1' : '0.2';
          card.style.pointerEvents   = show ? '' : 'none';
          card.style.transform       = show ? '' : 'scale(0.96)';
        });
      });
    });
  }

  /* ── 8. IMAGE ERROR FALLBACK ──────────────────────────────────── */
  function initImageFallbacks() {
    document.querySelectorAll('img[data-label]').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        replaceBrokenImage(img);
      } else {
        img.addEventListener('error', function () { replaceBrokenImage(this); });
      }
    });
  }

  function replaceBrokenImage(img) {
    const label       = img.getAttribute('data-label') || 'Image';
    const placeholder = document.createElement('div');
    placeholder.className = 'img-placeholder';
    placeholder.innerHTML = '<span>' + label + '</span>';
    if (img.parentNode) {
      img.parentNode.replaceChild(placeholder, img);
    }
  }

  /* ── 9. CONTACT FORM FRONT-END FEEDBACK ───────────────────────
     NOTE: Remove the e.preventDefault() line below and update
     the form's action="" attribute to connect to a real backend
     (Formspree, Netlify Forms, etc.)
  ────────────────────────────────────────────────────────────── */
  function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault(); /* ← REMOVE when connecting to real backend */

      const btn         = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent   = 'Sending…';
      btn.disabled      = true;

      setTimeout(function () {
        btn.textContent      = 'Message Sent — We\'ll be in touch!';
        btn.style.background = '#2a7a3b';

        form.reset();

        setTimeout(function () {
          btn.textContent      = originalText;
          btn.style.background = '';
          btn.disabled         = false;
        }, 4500);
      }, 1300);
    });
  }

})();
