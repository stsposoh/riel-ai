import './styles/main.scss';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BOOKING_URL = 'https://riel.zohobookings.com/#/test-drive';
const RIEL_ABOUT = 'https://riel.ua/about';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHeader() {
  const header = document.querySelector('.site-header');
  const headerAnchor = document.querySelector('.site-header-anchor');
  const topBar = document.querySelector('.top-bar');
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  // GitHub Pages: /repo/ або /repo/contacts.html — останній сегмент без крапки = головна
  const pathTrim = window.location.pathname.replace(/\/$/, '') || '';
  const segments = pathTrim.split('/').filter(Boolean);
  const lastSeg = segments[segments.length - 1] || '';
  const file = lastSeg.includes('.') ? lastSeg : 'index.html';

  document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http')) return;
    const target = href.split('/').pop();
    if (target === file) {
      a.classList.add('is-active');
    }
  });

  const updateNavDrawerTop = () => {
    if (!header) return;
    const bottom = Math.max(0, Math.round(header.getBoundingClientRect().bottom));
    document.documentElement.style.setProperty('--nav-drawer-top', `${bottom}px`);
  };

  /** Фіксуємо рядок шапки лише після того, як top-bar повністю виїхав вгору — стабільніше за sticky */
  const updateHeaderPin = () => {
    if (!headerAnchor || !topBar) return;
    const pin = topBar.getBoundingClientRect().bottom <= 0;
    headerAnchor.classList.toggle('is-fixed', pin);
  };

  const setScrolled = () => {
    const scrolled = window.scrollY > 12;
    if (headerAnchor) headerAnchor.classList.toggle('is-scrolled', scrolled);
    updateHeaderPin();
    updateNavDrawerTop();
  };
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
  window.addEventListener('resize', () => {
    updateHeaderPin();
    updateNavDrawerTop();
  }, { passive: true });

  const backdrop = document.querySelector('.nav-mobile-backdrop');
  const mobileClose = document.querySelector('.nav-mobile__close');

  const setMobileMenuOpen = (open) => {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.toggle('is-open', open);
    backdrop?.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      setMobileMenuOpen(!mobileNav.classList.contains('is-open'));
    });
    backdrop?.addEventListener('click', () => setMobileMenuOpen(false));
    mobileClose?.addEventListener('click', () => setMobileMenuOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMobileMenuOpen(false);
      }
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMobileMenuOpen(false));
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      a.addEventListener('click', (e) => {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      });
    }
  });
}

function initHeroMedia() {
  const wrap = document.querySelector('.hero__media-wrap');
  const img = document.querySelector('.hero__media');
  const loader = document.querySelector('.hero__loader');
  if (!img || !wrap) return;

  if (loader) loader.classList.add('is-visible');

  const onLoad = () => {
    img.classList.remove('hero__media--loading');
    if (loader) loader.classList.remove('is-visible');
  };

  if (img.complete) onLoad();
  else img.addEventListener('load', onLoad);
  img.addEventListener('error', onLoad);
}

function initGsap() {
  if (prefersReducedMotion()) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroMedia = document.querySelector('.hero__media');
  if (heroMedia) {
    gsap.to(heroMedia, {
      yPercent: 12,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  gsap.utils.toArray('.js-reveal').forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });

  gsap.utils.toArray('.js-stagger-parent').forEach((parent) => {
    const children = parent.querySelectorAll(':scope > .js-stagger-item');
    if (!children.length) return;
    gsap.from(children, {
      y: 28,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: parent,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  const wow = document.querySelector('.wow-reveal__bg');
  if (wow) {
    gsap.fromTo(
      wow,
      { clipPath: 'inset(0 0 100% 0)', scale: 1.2 },
      {
        clipPath: 'inset(0 0 0% 0)',
        scale: 1,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.wow-reveal',
          start: 'top 75%',
          end: 'center center',
          scrub: 1,
        },
      }
    );
  }
}

function initAccordion() {
  document.querySelectorAll('.accordion__item').forEach((item) => {
    const btn = item.querySelector('.accordion__btn');
    const panel = item.querySelector('.accordion__panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!status || !submitBtn) return;

    const consent = form.querySelector('input[name="consent"]');
    if (consent && !consent.checked) {
      status.textContent = 'Потрібна згода на обробку персональних даних.';
      status.className = 'form-status form-status--error';
      return;
    }

    submitBtn.disabled = true;
    status.textContent = 'Відправка…';
    status.className = 'form-status';

    setTimeout(() => {
      submitBtn.disabled = false;
      status.textContent = 'Дякуємо! Ми отримали ваше повідомлення та зв’яжемося найближчим часом.';
      status.className = 'form-status form-status--success';
      form.reset();
    }, 600);
  });
}

// Expose for inline HTML if needed
window.__FATHER_RIEL__ = { BOOKING_URL, RIEL_ABOUT };

initHeader();
initHeroMedia();
initAccordion();
initContactForm();

if (document.querySelector('.has-mobile-cta')) {
  document.body.classList.add('has-mobile-cta');
}

requestAnimationFrame(() => {
  initGsap();
});
