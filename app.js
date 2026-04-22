gsap.registerPlugin(ScrollTrigger);
function splitTextToWords(element) {
  const text = element.textContent;
  const words = text.split(/\s+/);
  element.innerHTML = words
    .map(word => `<span class="word-anim" style="display:inline-block;opacity:0;">${word}</span>`)
    .join(' ');
  return element.querySelectorAll('.word-anim');
}
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });
}
function initNavbarScroll() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  const navLinks = document.querySelectorAll('.nav-link-kenalai');
  const navCollapse = document.getElementById('navbarContent');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
}
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('#heroBadge', {
    opacity: 0,
    y: 20,
    duration: 0.6
  });
  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) {
    const words = splitTextToWords(heroTitle);
    tl.to(words, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    }, '-=0.3');
  }
  tl.from('#heroSubtitle', {
    opacity: 0,
    y: 30,
    duration: 0.7
  }, '-=0.2');
  tl.from('#heroCTA', {
    opacity: 0,
    y: 25,
    duration: 0.6
  }, '-=0.3');
  tl.from('#heroRobot', {
    scale: 0,
    opacity: 0,
    duration: 1.2,
    ease: 'elastic.out(1, 0.5)'
  }, '-=0.8');
  tl.from('.blob-mint, .blob-yellow', {
    scale: 0,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power2.out'
  }, '-=0.8');
  tl.from('.floating-shape', {
    opacity: 0,
    scale: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(1.7)'
  }, '-=0.6');
  gsap.to('#heroRobot', {
    y: -15,
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });
  gsap.utils.toArray('.floating-shape').forEach((shape, i) => {
    gsap.to(shape, {
      y: gsap.utils.random(-20, 20),
      x: gsap.utils.random(-10, 10),
      rotation: gsap.utils.random(-15, 15),
      duration: gsap.utils.random(3, 5),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: i * 0.3
    });
  });
}
function initWhatIsAIAnimations() {
  gsap.from('#whatTitle', {
    scrollTrigger: {
      trigger: '#what-is-ai',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });
  gsap.from('#whatSubtitle', {
    scrollTrigger: {
      trigger: '#what-is-ai',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out'
  });
  gsap.from('#analogyCard', {
    scrollTrigger: {
      trigger: '#analogyCard',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 50,
    scale: 0.95,
    duration: 0.9,
    ease: 'power3.out'
  });
  const iconBoxes = ['#iconBrain', '#iconGear', '#iconBulb'];
  iconBoxes.forEach((selector, index) => {
    const direction = index === 0 ? -1 : index === 2 ? 1 : 0;
    gsap.from(selector, {
      scrollTrigger: {
        trigger: '#iconFeatures',
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: direction * 80,
      y: direction === 0 ? 0 : 40,
      rotation: direction * 15,
      duration: 0.9,
      delay: index * 0.15,
      ease: 'power3.out'
    });
  });
}
function initDailyLifeAnimations() {
  gsap.from('#dailyTitle', {
    scrollTrigger: {
      trigger: '#daily-life',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });
  gsap.from('#dailySubtitle', {
    scrollTrigger: {
      trigger: '#daily-life',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out'
  });
  const cards = gsap.utils.toArray('.daily-card');
  cards.forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        end: 'top 60%',
        toggleActions: 'play none none none',
        once: true
      },
      opacity: 0,
      y: 60,
      duration: 0.8,
      delay: i * 0.15,
      ease: 'power3.out'
    });
  });
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -10,
        boxShadow: '0 16px 48px rgba(123, 44, 191, 0.15)',
        duration: 0.35,
        ease: 'power2.out'
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        boxShadow: '0 4px 20px rgba(29, 53, 87, 0.08)',
        duration: 0.35,
        ease: 'power2.out'
      });
    });
  });
}
function initFutureAnimations() {
  gsap.from('#futureTitle', {
    scrollTrigger: {
      trigger: '#future',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });
  gsap.from('#futureSubtitle', {
    scrollTrigger: {
      trigger: '#future',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out'
  });
  gsap.from('#futureText', {
    scrollTrigger: {
      trigger: '#futureText',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -60,
    duration: 1,
    ease: 'power3.out'
  });
  gsap.to('#futureCollabImg', {
    scrollTrigger: {
      trigger: '#future',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    },
    y: -50,
    ease: 'none'
  });
  gsap.from('#futureImageWrapper', {
    scrollTrigger: {
      trigger: '#futureImageWrapper',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: 60,
    scale: 0.9,
    duration: 1,
    ease: 'power3.out'
  });
}
function initFooterAnimations() {
  gsap.from('#waveDivider', {
    scrollTrigger: {
      trigger: '#cta-footer',
      start: 'top 95%',
      toggleActions: 'play none none none',
      once: true
    },
    scaleX: 0,
    transformOrigin: 'center',
    duration: 1.2,
    ease: 'power3.out'
  });
  gsap.from('.cta-glass-card', {
    scrollTrigger: {
      trigger: '#cta-footer',
      start: 'top 85%',
      toggleActions: 'play none none none',
      once: true
    },
    opacity: 0,
    scale: 0.9,
    y: 40,
    duration: 1,
    ease: 'power3.out'
  });
  gsap.from('#ctaTitle', {
    scrollTrigger: {
      trigger: '#cta-footer',
      start: 'top 85%',
      toggleActions: 'play none none none',
      once: true
    },
    opacity: 0,
    y: 20,
    duration: 0.7,
    delay: 0.3,
    ease: 'power3.out'
  });
  gsap.from('#ctaSubtitle', {
    scrollTrigger: {
      trigger: '#cta-footer',
      start: 'top 85%',
      toggleActions: 'play none none none',
      once: true
    },
    opacity: 0,
    y: 15,
    duration: 0.6,
    delay: 0.5,
    ease: 'power3.out'
  });
  gsap.from('#btn-learn-more', {
    scrollTrigger: {
      trigger: '#cta-footer',
      start: 'top 85%',
      toggleActions: 'play none none none',
      once: true
    },
    opacity: 0,
    scale: 0.85,
    y: 15,
    duration: 0.6,
    delay: 0.7,
    ease: 'back.out(1.7)'
  });
  gsap.from('.footer-bottom', {
    scrollTrigger: {
      trigger: '.footer-bottom',
      start: 'top 98%',
      toggleActions: 'play none none none',
      once: true
    },
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out'
  });
}
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link-kenalai');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
function initVisibilityFallback() {
  setTimeout(() => {
    const animatedSelectors = [
      '.daily-card', '#dailyTitle', '#dailySubtitle',
      '#futureTitle', '#futureSubtitle', '#futureText', '#futureImageWrapper',
      '.cta-glass-card', '#ctaTitle', '#ctaSubtitle', '#btn-learn-more', '.footer-bottom',
      '#waveDivider'
    ];
    animatedSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        const style = window.getComputedStyle(el);
        if (parseFloat(style.opacity) < 0.1) {
          gsap.to(el, { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.5 });
        }
      });
    });
  }, 4000);
}
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbarScroll();
  initSmoothScroll();
  initActiveNavHighlight();
  initHeroAnimations();
  initWhatIsAIAnimations();
  initDailyLifeAnimations();
  initFutureAnimations();
  initFooterAnimations();
  initVisibilityFallback();
});
