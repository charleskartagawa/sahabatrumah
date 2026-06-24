/* ============================================================
   main.js – Sahabat Rumah Landing Page
   ============================================================ */

/* ── 1. Dark / Light Mode ─────────────────────────────────── */
(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    root.classList.add('dark');
  }
})();

document.addEventListener('DOMContentLoaded', function () {
  /* Initialize Lucide icons */
  if (window.lucide) lucide.createIcons();

  /* ── 2. Theme Toggle ──────────────────────────────────────── */
  const themeToggles = document.querySelectorAll('[data-theme-toggle]');
  themeToggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcons(isDark);
    });
  });

  function updateThemeIcons(isDark) {
    document.querySelectorAll('[data-icon-sun]').forEach(function (el) {
      el.style.display = isDark ? 'block' : 'none';
    });
    document.querySelectorAll('[data-icon-moon]').forEach(function (el) {
      el.style.display = isDark ? 'none' : 'block';
    });
  }

  const initialDark = document.documentElement.classList.contains('dark');
  updateThemeIcons(initialDark);

  /* ── 3. Navbar Scroll Glass Effect ───────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 12) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }, { passive: true });

  /* ── 4. Mobile Menu ───────────────────────────────────────── */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  let menuOpen = false;

  mobileMenuBtn.addEventListener('click', function () {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('menu-open', menuOpen);
    menuIconOpen.style.display = menuOpen ? 'none' : 'block';
    menuIconClose.style.display = menuOpen ? 'block' : 'none';
  });

  /* Close mobile menu when a link is clicked */
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menuOpen = false;
      mobileMenu.classList.remove('menu-open');
      menuIconOpen.style.display = 'block';
      menuIconClose.style.display = 'none';
    });
  });

  /* ── 5. FAQ Accordion ─────────────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    const btn = item.querySelector('.faq-btn');
    const answer = item.querySelector('.faq-answer');
    const iconDown = btn.querySelector('.faq-icon-down');
    const iconUp = btn.querySelector('.faq-icon-up');

    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('faq-open');

      /* Close all */
      document.querySelectorAll('.faq-item.faq-open').forEach(function (openItem) {
        openItem.classList.remove('faq-open');
        openItem.querySelector('.faq-answer').style.maxHeight = '0';
        openItem.querySelector('.faq-answer').style.opacity = '0';
        openItem.querySelector('.faq-icon-down').style.display = 'block';
        openItem.querySelector('.faq-icon-up').style.display = 'none';
      });

      /* Open current if it was closed */
      if (!isOpen) {
        item.classList.add('faq-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.opacity = '1';
        iconDown.style.display = 'none';
        iconUp.style.display = 'block';
      }
    });
  });

  /* ── 6. Scroll Reveal (IntersectionObserver) ─────────────── */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.revealDelay || 0;
        setTimeout(function () {
          entry.target.classList.add('revealed');
        }, delay * 1000);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '-40px' });

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ── 7. Stats Counter Animation ──────────────────────────── */
  const statsSection = document.getElementById('stats-strip');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    document.querySelectorAll('[data-count]').forEach(function (el) {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
        const current = Math.round(eased * target);
        el.textContent = prefix + current + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  const statsObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) animateCounters();
  }, { threshold: 0.5 });

  if (statsSection) statsObserver.observe(statsSection);

  /* ── 8. Service Cards hover lift ─────────────────────────── */
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      card.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'translateY(0)';
    });
  });

  /* ── 9. Smooth scroll for anchor links ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── 10. Footer year ─────────────────────────────────────── */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
