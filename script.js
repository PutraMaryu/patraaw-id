// ===== SCRIPT.JS - Patraaw ID Web3 Landing Page =====

// Initialize AOS
AOS.init({
  duration: 800,
  once: true,
  offset: 50,
  easing: 'ease-out-cubic'
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');

if (navToggle && navMenu) {

  function openMenu() {
    navToggle.classList.add('active');
    navMenu.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Show overlay with slight delay so display:block kicks in before opacity
    if (navOverlay) {
      navOverlay.style.display = 'block';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          navOverlay.classList.add('active');
        });
      });
    }
  }

  function closeMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Fade out overlay then hide
    if (navOverlay) {
      navOverlay.classList.remove('active');
      navOverlay.addEventListener('transitionend', () => {
        navOverlay.style.display = 'none';
      }, { once: true });
    }
  }

  // Toggle on button click
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  // Close when a nav link is clicked
  document.querySelectorAll('.nav-link, .nav-cta-btn').forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });

  // Close on overlay click (click anywhere outside the panel)
  if (navOverlay) {
    navOverlay.addEventListener('click', () => closeMenu());
  }

  // Close menu when resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
      closeMenu();
    }
  });
}

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const chevron = button.querySelector('.faq-chevron');
  
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true' ? false : true;
    button.setAttribute('aria-expanded', expanded);
    answer.hidden = !expanded;
    
    // Rotate chevron icon
    if (chevron) {
      chevron.style.transform = expanded ? 'rotate(180deg)' : 'rotate(0deg)';
    }
    
    // Close other FAQ items (optional but better UX)
    faqItems.forEach(otherItem => {
      if (otherItem !== item) {
        const otherButton = otherItem.querySelector('.faq-question');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        const otherChevron = otherButton.querySelector('.faq-chevron');
        otherButton.setAttribute('aria-expanded', 'false');
        otherAnswer.hidden = true;
        if (otherChevron) otherChevron.style.transform = 'rotate(0deg)';
      }
    });
  });
});

// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.removeAttribute('hidden');
  } else {
    backToTop.setAttribute('hidden', '');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== PARTICLES EFFECT FOR HERO =====
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;
  
  particlesContainer.innerHTML = '';
  const particleCount = window.innerWidth < 768 ? 40 : 100;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${Math.random() * 3 + 1}px`;
    particle.style.height = particle.style.width;
    particle.style.animationDuration = `${Math.random() * 8 + 4}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.background = `rgba(96, 165, 250, ${Math.random() * 0.4 + 0.1})`;
    particlesContainer.appendChild(particle);
  }
}

createParticles();
window.addEventListener('resize', createParticles);

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId === '') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 70;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== GLOW EFFECT ON HOVER FOR BUTTONS =====
const glowButtons = document.querySelectorAll('.btn-primary');
glowButtons.forEach(btn => {
  btn.addEventListener('mouseenter', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  });
});

// ===== INTERSECTION OBSERVER FOR REVEAL ANIMATIONS (Fallback) =====
const revealElements = document.querySelectorAll('.benefit-item, .problem-card, .curriculum-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
  if (!el.hasAttribute('data-aos')) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  }
});

// ===== LAZY LOADING FOR BACKGROUND IMAGES =====
if ('IntersectionObserver' in window) {
  const bgElements = document.querySelectorAll('[data-bg]');
  const bgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const bgUrl = el.getAttribute('data-bg');
        if (bgUrl) {
          el.style.backgroundImage = `url(${bgUrl})`;
          el.removeAttribute('data-bg');
        }
        bgObserver.unobserve(el);
      }
    });
  });
  bgElements.forEach(el => bgObserver.observe(el));
}

const cards = document.querySelectorAll('.problem-card, .curriculum-card, .benefit-item');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

console.log('Patraaw ID Web3 Landing Page loaded successfully!');