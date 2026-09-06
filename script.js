'use strict';

// ========================================
// CONFIG
// ========================================
const LINKS = {
  demo: 'https://demo.freedomplatform.cc',
  login: 'https://app.freedomplatform.cc',
  instagram: 'https://instagram.com/FreedomPlatform.az',
  email: 'mailto:hello@freedomplatform.cc'
};

const SHOWCASE = {
  dashboard: {
    title: 'Əsas panel',
    text: 'Gündəlik satış, aktiv əməliyyatlar və əsas göstəricilər bir baxışda görünür.',
    image: 'assets/screenshots/employee_dashboard.png',
    alt: 'Freedom Platform əsas panel görüntüsü'
  },
  sessions: {
    title: 'Sessiyalar',
    text: 'İş yerləri üzrə sessiyaları başladın, dayandırın və istifadə müddətini izləyin.',
    image: 'assets/screenshots/sessions.png',
    alt: 'Freedom Platform sessiyalar görüntüsü'
  },
  orders: {
    title: 'Sifarişlər',
    text: 'Məhsul və xidmət satışlarını eyni sifariş axınında idarə edin.',
    image: 'assets/screenshots/orders.png',
    alt: 'Freedom Platform sifarişlər görüntüsü'
  },
  inventory: {
    title: 'Anbar',
    text: 'Qalıqlar, alışlar və anbar hərəkətləri üzrə nəzarəti bir yerdə saxlayın.',
    image: 'assets/screenshots/inventory.png',
    alt: 'Freedom Platform anbar görüntüsü'
  },
  finance: {
    title: 'Maliyyə',
    text: 'Gəlir, xərc və biznes nəticələrini daha aydın izləyin.',
    image: 'assets/screenshots/finance.png',
    alt: 'Freedom Platform maliyyə görüntüsü'
  },
  cash: {
    title: 'Kassa',
    text: 'Nağd və kart ödənişlərini, kassa qalığını və gündəlik hərəkətləri izləyin.',
    image: 'assets/screenshots/cash.png',
    alt: 'Freedom Platform kassa görüntüsü'
  },
  shifts: {
    title: 'Növbələr',
    text: 'İşçi növbələrinin açılışını, bağlanışını və nəticələrini nəzarətdə saxlayın.',
    image: 'assets/screenshots/shifts.png',
    alt: 'Freedom Platform növbələr görüntüsü'
  },
  workplaces: {
    title: 'İş yerləri',
    text: 'Masa, oyun zonası, VIP otaq və digər iş sahələrinin statusunu real vaxtda görün.',
    image: 'assets/screenshots/workplaces.png',
    alt: 'Freedom Platform iş yerləri görüntüsü'
  },
  products: {
    title: 'Məhsullar',
    text: 'Məhsul, xidmət, qiymət və satış məlumatlarını vahid kataloqda idarə edin.',
    image: 'assets/screenshots/products.png',
    alt: 'Freedom Platform məhsullar görüntüsü'
  },
  customers: {
    title: 'Müştərilər',
    text: 'Müştəri profillərini, ziyarət tarixçəsini və loyallıq məlumatlarını bir yerdə saxlayın.',
    image: 'assets/screenshots/customers.png',
    alt: 'Freedom Platform müştərilər görüntüsü'
  },
  reports: {
    title: 'Hesabatlar',
    text: 'Satış, sessiya, anbar və maliyyə göstəricilərini aydın hesabatlarda müqayisə edin.',
    image: 'assets/screenshots/reports.png',
    alt: 'Freedom Platform hesabatlar görüntüsü'
  },
  users: {
    title: 'İstifadəçilər',
    text: 'Komanda üzvləri üçün rollar, girişlər və səlahiyyət səviyyələri təyin edin.',
    image: 'assets/screenshots/users.png',
    alt: 'Freedom Platform istifadəçilər görüntüsü'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('[data-header]');

  // ========================================
  // HEADER
  // ========================================
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8 || document.body.classList.contains('blog-page'));
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  document.querySelectorAll('[data-external]').forEach((link) => {
    const key = link.dataset.external;
    if (LINKS[key]) link.href = LINKS[key];
  });

  // ========================================
  // MOBILE MENU
  // ========================================
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobilePanel = document.querySelector('[data-mobile-panel]');
  const closeMenu = () => {
    if (!header || !menuToggle) return;
    header.classList.remove('menu-open');
    document.body.classList.remove('mobile-menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (mobilePanel) mobilePanel.setAttribute('aria-hidden', 'true');
  };

  if (header && menuToggle && mobilePanel) {
    mobilePanel.setAttribute('aria-hidden', 'true');
    menuToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('menu-open');
      document.body.classList.toggle('mobile-menu-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobilePanel.setAttribute('aria-hidden', String(!isOpen));
    });
    mobilePanel.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMenu();
    }, { passive: true });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ========================================
  // HERO SLIDER
  // ========================================
  document.querySelectorAll('[data-hero-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('[data-slide]')];
    const dotsWrap = slider.querySelector('[data-slider-dots]');
    let index = 0;
    let timer = null;
    let startX = 0;
    let dragging = false;

    function showSlide(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === index));
      dotsWrap.querySelectorAll('button').forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
    }

    function stop() {
      if (timer) window.clearInterval(timer);
    }

    function start() {
      stop();
      timer = window.setInterval(() => showSlide(index + 1), 3800);
    }

    function handleSwipe(endX) {
      const diff = endX - startX;
      if (Math.abs(diff) > 45) showSlide(index + (diff < 0 ? 1 : -1));
      start();
    }

    slides.forEach((slide, slideIndex) => {
      const image = slide.querySelector('img');
      if (image) {
        image.addEventListener('error', () => slide.classList.add('is-missing'));
        image.addEventListener('load', () => slide.classList.remove('is-missing'));
        if (image.complete && image.naturalWidth === 0) slide.classList.add('is-missing');
      }

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `${slideIndex + 1}-ci slayda keç`);
      dot.addEventListener('click', () => showSlide(slideIndex));
      dotsWrap.appendChild(dot);
    });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener('touchend', (event) => handleSwipe(event.changedTouches[0].clientX));
    slider.addEventListener('mousedown', (event) => { dragging = true; startX = event.clientX; stop(); });
    window.addEventListener('mouseup', (event) => {
      if (!dragging) return;
      dragging = false;
      handleSwipe(event.clientX);
    });

    showSlide(0);
    start();
  });

  // ========================================
  // SCROLL REVEAL
  // ========================================
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item, itemIndex) => {
      item.style.transitionDelay = `${Math.min(itemIndex % 5, 4) * 45}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // ========================================
  // PRODUCT SHOWCASE
  // ========================================
  document.querySelectorAll('[data-showcase]').forEach((showcase) => {
    const buttons = showcase.querySelectorAll('[data-showcase-tab]');
    const select = showcase.querySelector('[data-showcase-select]');
    const title = showcase.querySelector('[data-showcase-title]');
    const text = showcase.querySelector('[data-showcase-text]');
    const image = showcase.querySelector('[data-showcase-image]');
    const imageBox = showcase.querySelector('.showcase-image');

    image.addEventListener('error', () => imageBox.classList.add('is-missing'));
    image.addEventListener('load', () => imageBox.classList.remove('is-missing'));
    if (image.complete && image.naturalWidth === 0) imageBox.classList.add('is-missing');

    const showPanel = (key) => {
      const data = SHOWCASE[key];
      if (!data) return;

      buttons.forEach((item) => {
        const isActive = item.dataset.showcaseTab === key;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-selected', String(isActive));
      });
      if (select) select.value = key;

      imageBox.classList.add('fading');
      window.setTimeout(() => {
        title.textContent = data.title;
        text.textContent = data.text;
        image.alt = data.alt;
        imageBox.classList.remove('is-missing');
        image.src = data.image;
        imageBox.classList.remove('fading');
      }, 160);
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => showPanel(button.dataset.showcaseTab));
    });
    if (select) select.addEventListener('change', () => showPanel(select.value));
  });

  // ========================================
  // FAQ
  // ========================================
  document.querySelectorAll('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });

  // ========================================
  // CONTACT FORM
  // ========================================
  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    const status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // TODO: connect application form backend/email.
      form.reset();
      status.textContent = 'Müraciətiniz qəbul edildi.';
    });
  });
});
