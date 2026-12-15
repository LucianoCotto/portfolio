
// ===================== LOADER =====================
(function() {
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderCounter = document.getElementById('loaderCounter');
  let count = 0;

  const loadInterval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 2;
    if (count > 100) count = 100;
    loaderBar.style.width = count + '%';
    loaderCounter.textContent = count;

    if (count >= 100) {
      clearInterval(loadInterval);
      setTimeout(() => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            loader.style.display = 'none';
            initAnimations();
          }
        });
      }, 400);
    }
  }, 50);
})();

// ===================== CUSTOM CURSOR =====================
(function() {
  const dot = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.15, ease: 'power2.out' });
  });
})();

// ===================== NAVIGATION =====================
 (function() {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  let lastScroll = 0;
  let menuOpen = false;

  // Auto-hide on scroll down
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 100) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }
    lastScroll = currentScroll;
    updateActiveNav();
  });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    toggle.classList.toggle('nav-toggle--open', menuOpen);
    mobileMenu.classList.toggle('mobile-menu--open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  });

  // Mobile links
  document.querySelectorAll('[data-mobile-link]').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      toggle.classList.remove('nav-toggle--open');
      mobileMenu.classList.remove('mobile-menu--open');
      document.body.style.overflow = '';
    });
  });

  // Active nav on scroll
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id], .hero[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  }

 // Smooth scroll for nav links
/*  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        gsap.to(window, {
          scrollTo: { y: target, offsetY: 60 },
          duration: 1,
          ease: 'power3.inOut'
        });
      }
    });
  });*/

  // CTA nav scroll
  /*document.querySelectorAll('.nav-contact, a[href^="#"]').forEach(link => {
    if (!link.classList.contains('nav-links') && !link.closest('.nav-links')) {
      link.addEventListener('click', (e) => {
        if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(link.getAttribute('href'));
          if (target) {
            gsap.to(window, {
              scrollTo: { y: target, offsetY: 60 },
              duration: 1,
              ease: 'power3.inOut'
            });
          }
        }
      });
    }
  });*/

  
})();

// ===================== GSAP ANIMATIONS =====================
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // Hero text reveal
  gsap.from('.hero-eyebrow', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2
  });

  gsap.from('.hero-headline .reveal-up', {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: 'power3.out',
    delay: 0.4
  });

  gsap.from('.hero-sub', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 1
  });

  gsap.from('.hero-ctas', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 1.2
  });

  gsap.from('.hero-stat', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    delay: 1.5
  });

  // Counter animation
  document.querySelectorAll('.counter').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    gsap.to(counter, {
      textContent: target,
      duration: 2,
      ease: 'power1.out',
      snap: { textContent: 1 },
      delay: 1.8,
      onUpdate: function() {
        counter.textContent = Math.round(parseFloat(counter.textContent));
      }
    });
  });

  // Scroll-triggered reveals
  gsap.utils.toArray('.reveal-up').forEach(el => {
    // Skip hero items (already animated)
    if (el.closest('.hero')) return;

    gsap.fromTo(el, {
      y: 40,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.fromTo(el, {
      scale: 0.92,
      opacity: 0
    }, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.fromTo(el, {
      x: 40,
      opacity: 0
    }, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.fromTo(el, {
      x: -40,
      opacity: 0
    }, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Parallax hero background
  gsap.to('.hero-bg-grid', {
    y: -100,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // Specialty cards stagger
  gsap.utils.toArray('.specialty-card').forEach((card, i) => {
    gsap.fromTo(card, {
      y: 40,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.specialties-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Marquee speed up on scroll
  const marqueeTrack = document.querySelector('.marquee-track');
  ScrollTrigger.create({
    trigger: '.marquee-section',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const speed = 30 - (self.velocity / 50);
      marqueeTrack.style.animationDuration = Math.max(10, speed) + 's';
    }
  });
}

// ===================== CONTACT FORM =====================
(function() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const project = formData.get('project');
    const message = formData.get('message');

    // Create WhatsApp message
    const whatsappMsg = encodeURIComponent(
      `Hola Luciano! 👋\n\n` +
      `*Nombre:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Proyecto:* ${project}\n` +
      `*Mensaje:* ${message}`
    );

    // Open WhatsApp
    window.open(`https://wa.me/5491100000000?text=${whatsappMsg}`, '_blank');


  });
})();

// ===================== REEL CLICK =====================
(function() {
  const reel = document.getElementById('reelContainer');
  reel.addEventListener('click', () => {
    // In production, this would open a video modal or play the reel
    // For now, show a feedback animation
    gsap.to(reel.querySelector('.reel-play-btn'), {
      scale: 1.2,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
  });
})();

// ===================== LIGHTBOX =====================
(function() {
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxContent = document.getElementById('lightboxContent');

  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('lightbox--open');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('lightbox--open');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('lightbox--open');
    }
  });
})();

// ===================== SPECIALTY CARD CLICKS =====================
(function() {
  document.querySelectorAll('.specialty-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const href = card.getAttribute('href');
      if (href) {
        const target = document.querySelector(href);
        if (target) {
          gsap.to(window, {
            scrollTo: { y: target, offsetY: 60 },
            duration: 1,
            ease: 'power3.inOut'
          });
        }
      }
    });
  });
})();
