/* =============================================
   KAVIYA C — PORTFOLIO JAVASCRIPT
   ============================================= */

(function () {
  'use strict';

  /* ---- DOM REFS ---- */
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const navItems  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');
  const revealEls = document.querySelectorAll('.scroll-reveal');
  const form      = document.getElementById('contactForm');
  const formNote  = document.getElementById('formNote');

  /* ============================================
     1. NAVBAR — scroll background + toggle
     ============================================ */
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  /* ============================================
     2. ACTIVE NAV SECTION HIGHLIGHT
     ============================================ */
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ============================================
     3. SCROLL-REVEAL ANIMATION
     ============================================ */
  // Add scroll-reveal to section children automatically
  const revealTargets = document.querySelectorAll(
    '.about-grid > *, .skills-grid > *, .projects-grid > *, .contact-grid > *,' +
    '.about-edu .edu-card, .about-edu .cert-card, .section-header'
  );

  revealTargets.forEach((el, i) => {
    el.classList.add('scroll-reveal');
    el.style.transitionDelay = `${(i % 4) * 0.10}s`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -80px 0px', threshold: 0.08 }
  );

  document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

  /* ============================================
     4. SMOOTH SCROLL for anchor links
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ============================================
     5. CONTACT FORM (mailto fallback)
     ============================================ */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showNote('Please fill in all fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNote('Please enter a valid email address.', 'error');
        return;
      }

      // Compose mailto link
      const subject = encodeURIComponent(`Portfolio Enquiry from ${name}`);
      const body    = encodeURIComponent(`Hi Kaviya,\n\n${message}\n\nBest regards,\n${name}\n${email}`);
      window.location.href = `mailto:ckaviya01@gmail.com?subject=${subject}&body=${body}`;

      showNote('Opening your mail client… Thank you for reaching out! 🌸', 'success');
      form.reset();
    });
  }

  function showNote(msg, type) {
    formNote.textContent = msg;
    formNote.style.color = type === 'error' ? '#b87878' : '#9b85be';
    setTimeout(() => { formNote.textContent = ''; }, 5000);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ============================================
     6. SKILL BADGE ripple-click effect
     ============================================ */
  document.querySelectorAll('.badge').forEach(badge => {
    badge.addEventListener('click', function () {
      this.style.transform = 'scale(0.92)';
      setTimeout(() => { this.style.transform = ''; }, 180);
    });
  });

  /* ============================================
     7. PROJECT CARD tilt on mouse move (desktop)
     ============================================ */
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      const rotateX = -(y / rect.height) * 6;
      const rotateY =  (x / rect.width)  * 6;
      card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease';
    });

    card.addEventListener('mouseenter', function () {
      card.style.transition = 'transform 0.1s ease, box-shadow 0.35s ease, border-color 0.35s ease';
    });
  });

  /* ============================================
     8. INIT scroll handler
     ============================================ */
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run once on load

  /* ============================================
     9. HERO typing cursor blink on title
     ============================================ */
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.innerHTML = heroTitle.textContent + '<span class="cursor">|</span>';
    const style = document.createElement('style');
    style.textContent = `
      .cursor {
        display: inline-block;
        color: var(--rose-deep);
        animation: blink 1.1s step-end infinite;
        margin-left: 2px;
        font-style: normal;
      }
      @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    `;
    document.head.appendChild(style);
  }

})();
