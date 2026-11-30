'use strict';

// ========================================
// CONFIG
// ========================================
const LINKS = {
  demo: 'https://demo.freedomplatform.cc',
  login: 'https://app.freedomplatform.cc',
  instagram: 'https://www.instagram.com/freedomplatform.az/',
  email: 'mailto:farid.guseinow@gmail.com'
};

const LANGUAGES = ['az', 'ru', 'en'];
const ACTIVE_LANGUAGE = LANGUAGES.includes(document.documentElement.lang) ? document.documentElement.lang : 'az';
const DYNAMIC_TRANSLATIONS = {
  ru: {
    'Əsas panel': 'Главная панель', 'Sessiyalar': 'Сессии', 'Sifarişlər': 'Заказы', 'Anbar': 'Склад',
    'Maliyyə': 'Финансы', 'Kassa': 'Касса', 'Növbələr': 'Смены', 'İş yerləri': 'Рабочие места',
    'Məhsullar': 'Товары', 'Müştərilər': 'Клиенты', 'Hesabatlar': 'Отчёты', 'İstifadəçilər': 'Пользователи',
    'Gündəlik satış, aktiv əməliyyatlar və əsas göstəricilər bir baxışda görünür.': 'Ежедневные продажи, активные операции и ключевые показатели видны с первого взгляда.',
    'İş yerləri üzrə sessiyaları başladın, dayandırın və istifadə müddətini izləyin.': 'Запускайте и завершайте сессии по рабочим местам и контролируйте время использования.',
    'Məhsul və xidmət satışlarını eyni sifariş axınında idarə edin.': 'Управляйте продажами товаров и услуг в едином процессе заказов.',
    'Qalıqlar, alışlar və anbar hərəkətləri üzrə nəzarəti bir yerdə saxlayın.': 'Контролируйте остатки, закупки и складские движения в одном месте.',
    'Gəlir, xərc və biznes nəticələrini daha aydın izləyin.': 'Наглядно отслеживайте доходы, расходы и результаты бизнеса.',
    'Nağd və kart ödənişlərini, kassa qalığını və gündəlik hərəkətləri izləyin.': 'Отслеживайте наличные и карточные платежи, остаток кассы и ежедневные операции.',
    'İşçi növbələrinin açılışını, bağlanışını və nəticələrini nəzarətdə saxlayın.': 'Контролируйте открытие, закрытие и результаты смен сотрудников.',
    'Masa, oyun zonası, VIP otaq və digər iş sahələrinin statusunu real vaxtda görün.': 'Следите за статусом столов, игровых зон, VIP-комнат и других рабочих мест в реальном времени.',
    'Məhsul, xidmət, qiymət və satış məlumatlarını vahid kataloqda idarə edin.': 'Управляйте товарами, услугами, ценами и продажами в едином каталоге.',
    'Müştəri profillərini, ziyarət tarixçəsini və loyallıq məlumatlarını bir yerdə saxlayın.': 'Храните профили клиентов, историю посещений и данные лояльности в одном месте.',
    'Satış, sessiya, anbar və maliyyə göstəricilərini aydın hesabatlarda müqayisə edin.': 'Сравнивайте продажи, сессии, складские и финансовые показатели в понятных отчётах.',
    'Komanda üzvləri üçün rollar, girişlər və səlahiyyət səviyyələri təyin edin.': 'Назначайте роли, доступы и уровни полномочий для команды.',
    'Müraciət göndərilir...': 'Заявка отправляется...',
    'Müraciətiniz qəbul edildi.': 'Ваша заявка принята.',
    'Müraciəti göndərmək mümkün olmadı. Zəhmət olmasa, bir az sonra yenidən cəhd edin.': 'Не удалось отправить заявку. Пожалуйста, попробуйте ещё раз позже.'
  },
  en: {
    'Əsas panel': 'Dashboard', 'Sessiyalar': 'Sessions', 'Sifarişlər': 'Orders', 'Anbar': 'Inventory',
    'Maliyyə': 'Finance', 'Kassa': 'Cash desk', 'Növbələr': 'Shifts', 'İş yerləri': 'Workstations',
    'Məhsullar': 'Products', 'Müştərilər': 'Customers', 'Hesabatlar': 'Reports', 'İstifadəçilər': 'Users',
    'Gündəlik satış, aktiv əməliyyatlar və əsas göstəricilər bir baxışda görünür.': 'See daily sales, active operations and key metrics at a glance.',
    'İş yerləri üzrə sessiyaları başladın, dayandırın və istifadə müddətini izləyin.': 'Start and stop sessions by workstation and track usage time.',
    'Məhsul və xidmət satışlarını eyni sifariş axınında idarə edin.': 'Manage product and service sales in one ordering flow.',
    'Qalıqlar, alışlar və anbar hərəkətləri üzrə nəzarəti bir yerdə saxlayın.': 'Control stock, purchases and inventory movements in one place.',
    'Gəlir, xərc və biznes nəticələrini daha aydın izləyin.': 'Track revenue, expenses and business results more clearly.',
    'Nağd və kart ödənişlərini, kassa qalığını və gündəlik hərəkətləri izləyin.': 'Track cash and card payments, cash balance and daily movements.',
    'İşçi növbələrinin açılışını, bağlanışını və nəticələrini nəzarətdə saxlayın.': 'Control employee shift opening, closing and results.',
    'Masa, oyun zonası, VIP otaq və digər iş sahələrinin statusunu real vaxtda görün.': 'See the live status of tables, gaming zones, VIP rooms and other work areas.',
    'Məhsul, xidmət, qiymət və satış məlumatlarını vahid kataloqda idarə edin.': 'Manage products, services, prices and sales data in one catalog.',
    'Müştəri profillərini, ziyarət tarixçəsini və loyallıq məlumatlarını bir yerdə saxlayın.': 'Keep customer profiles, visit history and loyalty data in one place.',
    'Satış, sessiya, anbar və maliyyə göstəricilərini aydın hesabatlarda müqayisə edin.': 'Compare sales, session, inventory and finance metrics in clear reports.',
    'Komanda üzvləri üçün rollar, girişlər və səlahiyyət səviyyələri təyin edin.': 'Assign roles, access and permission levels for team members.',
    'Müraciət göndərilir...': 'Sending your application...',
    'Müraciətiniz qəbul edildi.': 'Your application has been received.',
    'Müraciəti göndərmək mümkün olmadı. Zəhmət olmasa, bir az sonra yenidən cəhd edin.': 'We could not send your application. Please try again later.'
  }
};

const translateDynamic = (text) => DYNAMIC_TRANSLATIONS[ACTIVE_LANGUAGE]?.[text] || text;
const assetUrl = (relativePath) => {
  const script = document.querySelector('script[src$="script.js"]');
  return new URL(relativePath, script?.src || document.baseURI).href;
};

// Only dashboard, sessions and finance have real screenshots; the other tabs are
// commented out in index.html (TODO(showcase)) until their screenshots exist.
const SHOWCASE = {
  dashboard: {
    title: 'Əsas panel',
    text: 'Gündəlik satış, aktiv əməliyyatlar və əsas göstəricilər bir baxışda görünür.',
    image: assetUrl('assets/screenshots/employee_dashboard.webp'),
    alt: 'Freedom Platform əsas panel görüntüsü'
  },
  sessions: {
    title: 'Sessiyalar',
    text: 'İş yerləri üzrə sessiyaları başladın, dayandırın və istifadə müddətini izləyin.',
    image: assetUrl('assets/screenshots/sessia.webp'),
    alt: 'Freedom Platform sessiyalar görüntüsü'
  },
  orders: {
    title: 'Sifarişlər',
    text: 'Məhsul və xidmət satışlarını eyni sifariş axınında idarə edin.',
    image: assetUrl('assets/screenshots/orders.png'),
    alt: 'Freedom Platform sifarişlər görüntüsü'
  },
  inventory: {
    title: 'Anbar',
    text: 'Qalıqlar, alışlar və anbar hərəkətləri üzrə nəzarəti bir yerdə saxlayın.',
    image: assetUrl('assets/screenshots/inventory.png'),
    alt: 'Freedom Platform anbar görüntüsü'
  },
  finance: {
    title: 'Maliyyə',
    text: 'Gəlir, xərc və biznes nəticələrini daha aydın izləyin.',
    image: assetUrl('assets/screenshots/finances.webp'),
    alt: 'Freedom Platform maliyyə görüntüsü'
  },
  cash: {
    title: 'Kassa',
    text: 'Nağd və kart ödənişlərini, kassa qalığını və gündəlik hərəkətləri izləyin.',
    image: assetUrl('assets/screenshots/cash.png'),
    alt: 'Freedom Platform kassa görüntüsü'
  },
  shifts: {
    title: 'Növbələr',
    text: 'İşçi növbələrinin açılışını, bağlanışını və nəticələrini nəzarətdə saxlayın.',
    image: assetUrl('assets/screenshots/shifts.png'),
    alt: 'Freedom Platform növbələr görüntüsü'
  },
  workplaces: {
    title: 'İş yerləri',
    text: 'Masa, oyun zonası, VIP otaq və digər iş sahələrinin statusunu real vaxtda görün.',
    image: assetUrl('assets/screenshots/workplaces.png'),
    alt: 'Freedom Platform iş yerləri görüntüsü'
  },
  products: {
    title: 'Məhsullar',
    text: 'Məhsul, xidmət, qiymət və satış məlumatlarını vahid kataloqda idarə edin.',
    image: assetUrl('assets/screenshots/products.png'),
    alt: 'Freedom Platform məhsullar görüntüsü'
  },
  customers: {
    title: 'Müştərilər',
    text: 'Müştəri profillərini, ziyarət tarixçəsini və loyallıq məlumatlarını bir yerdə saxlayın.',
    image: assetUrl('assets/screenshots/customers.png'),
    alt: 'Freedom Platform müştərilər görüntüsü'
  },
  reports: {
    title: 'Hesabatlar',
    text: 'Satış, sessiya, anbar və maliyyə göstəricilərini aydın hesabatlarda müqayisə edin.',
    image: assetUrl('assets/screenshots/reports.png'),
    alt: 'Freedom Platform hesabatlar görüntüsü'
  },
  users: {
    title: 'İstifadəçilər',
    text: 'Komanda üzvləri üçün rollar, girişlər və səlahiyyət səviyyələri təyin edin.',
    image: assetUrl('assets/screenshots/users.png'),
    alt: 'Freedom Platform istifadəçilər görüntüsü'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('[data-header]');

  // ========================================
  // LANGUAGE SWITCHER
  // ========================================
  const getCurrentRoute = () => {
    const parts = window.location.pathname.split('/').filter(Boolean);
    const languagePosition = parts.findIndex((part) => LANGUAGES.includes(part));
    if (languagePosition >= 0) return parts.slice(languagePosition + 1).join('/') || 'index.html';
    const fileName = parts.at(-1) || 'index.html';
    return parts.at(-2) === 'blog' ? `blog/${fileName}` : fileName;
  };

  const languageHref = (language) => {
    const route = getCurrentRoute();
    if (window.location.protocol !== 'file:') {
      const cleanRoute = route === 'index.html' ? '' : route;
      return `/${language}/${cleanRoute}${window.location.hash}`;
    }
    const parts = window.location.pathname.split('/').filter(Boolean);
    const languagePosition = parts.findIndex((part) => LANGUAGES.includes(part));
    const routeDepth = route.split('/').length;
    const levelsUp = languagePosition >= 0 ? routeDepth : Math.max(routeDepth - 1, 0);
    return `${'../'.repeat(levelsUp)}${language}/${route}${window.location.hash}`;
  };

  // Language dropdown with flags. Picking a language fades the page out and
  // loads the same page in that language.
  const FLAGS = {
    az: '<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#00b5e2" d="M0 0h30v6.67H0z"/><path fill="#ef3340" d="M0 6.67h30v6.66H0z"/><path fill="#509e2f" d="M0 13.33h30V20H0z"/><circle cx="14" cy="10" r="2.6" fill="#fff"/><circle cx="14.7" cy="10" r="2.1" fill="#ef3340"/><path fill="#fff" d="m17.6 10 .9-.4-.4-.9.9.4.4-.9.4.9.9-.4-.4.9.9.4-.9.4.4.9-.9-.4-.4.9-.4-.9-.9.4.4-.9z"/></svg>',
    ru: '<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#fff" d="M0 0h30v6.67H0z"/><path fill="#0039a6" d="M0 6.67h30v6.66H0z"/><path fill="#d52b1e" d="M0 13.33h30V20H0z"/></svg>',
    en: '<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="m0 0 60 40M60 0 0 40"/><path stroke="#c8102e" stroke-width="3" d="m0 0 60 40M60 0 0 40"/><path stroke="#fff" stroke-width="12" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="7" d="M30 0v40M0 20h60"/></svg>'
  };
  const LANGUAGE_NAMES = { az: 'Azərbaycanca', ru: 'Русский', en: 'English' };
  const CHEVRON = '<svg class="lang-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const CHECK = '<svg class="lang-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const switcherLabel = ACTIVE_LANGUAGE === 'ru' ? 'Выбор языка' : ACTIVE_LANGUAGE === 'en' ? 'Language' : 'Dil seçimi';

  const goTo = (href) => {
    document.body.classList.add('page-leaving');
    window.setTimeout(() => { window.location.href = href; }, 220);
  };

  const openSwitchers = new Set();
  const closeSwitcher = (switcher) => {
    switcher.classList.remove('open');
    switcher.querySelector('.lang-current')?.setAttribute('aria-expanded', 'false');
    openSwitchers.delete(switcher);
  };

  const createLanguageSwitcher = () => {
    const wrap = document.createElement('div');
    wrap.className = 'language-switcher';
    const menuId = `lang-menu-${Math.random().toString(36).slice(2, 8)}`;
    wrap.innerHTML = `
      <button class="lang-current" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="${menuId}" aria-label="${switcherLabel}: ${LANGUAGE_NAMES[ACTIVE_LANGUAGE]}">
        <span class="lang-flag">${FLAGS[ACTIVE_LANGUAGE]}</span><span class="lang-code">${ACTIVE_LANGUAGE.toUpperCase()}</span>${CHEVRON}
      </button>
      <div class="lang-menu" id="${menuId}" role="menu">
        ${LANGUAGES.map((language) => `<a role="menuitem" href="${languageHref(language)}" lang="${language}" hreflang="${language}"${language === ACTIVE_LANGUAGE ? ' aria-current="true"' : ''}><span class="lang-flag">${FLAGS[language]}</span><span>${LANGUAGE_NAMES[language]}</span>${language === ACTIVE_LANGUAGE ? CHECK : ''}</a>`).join('')}
      </div>`;
    const button = wrap.querySelector('.lang-current');
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !wrap.classList.contains('open');
      openSwitchers.forEach(closeSwitcher);
      if (willOpen) {
        wrap.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
        openSwitchers.add(wrap);
      }
    });
    wrap.querySelectorAll('.lang-menu a').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        closeSwitcher(wrap);
        if (link.getAttribute('aria-current') === 'true') return;
        goTo(link.href);
      });
    });
    return wrap;
  };

  document.addEventListener('click', (event) => {
    openSwitchers.forEach((switcher) => { if (!switcher.contains(event.target)) closeSwitcher(switcher); });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') openSwitchers.forEach(closeSwitcher);
  });
  // Coming back via the browser's back button restores the page from cache: undo the fade.
  window.addEventListener('pageshow', () => document.body.classList.remove('page-leaving'));

  const headerActions = header?.querySelector('.header-actions');
  const mobileLanguagePanel = header?.querySelector('[data-mobile-panel]');
  if (headerActions) headerActions.prepend(createLanguageSwitcher());
  if (mobileLanguagePanel) {
    const mobileNavigation = mobileLanguagePanel.querySelector('nav');
    mobileNavigation?.after(createLanguageSwitcher());
  }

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
    if (!LINKS[key]) return;
    if (key === 'demo' || key === 'login') {
      const url = new URL(LINKS[key]);
      url.searchParams.set('lang', ACTIVE_LANGUAGE);
      link.href = url.href;
    } else {
      link.href = LINKS[key];
    }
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
        if (title) title.textContent = translateDynamic(data.title);
        text.textContent = translateDynamic(data.text);
        image.alt = `${translateDynamic(data.title)} — Freedom Platform`;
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
  // PRICING: monthly / yearly toggle
  // ========================================
  document.querySelectorAll('[data-billing]').forEach((section) => {
    const options = section.querySelectorAll('[data-billing-option]');
    const setBilling = (period) => {
      section.dataset.billing = period;
      options.forEach((option) => {
        const active = option.dataset.billingOption === period;
        option.classList.toggle('active', active);
        option.setAttribute('aria-pressed', String(active));
      });
      section.querySelectorAll('.plan-amount').forEach((amount) => {
        amount.textContent = amount.dataset[period];
      });
    };
    options.forEach((option) => option.addEventListener('click', () => setBilling(option.dataset.billingOption)));
  });

  // Application form: remember which plan the visitor came from (application.html#plan-business)
  const planField = document.querySelector('[data-plan-field]');
  const planMatch = window.location.hash.match(/^#plan-(start|business|premium)$/);
  if (planField && planMatch) {
    planField.value = planMatch[1].charAt(0).toUpperCase() + planMatch[1].slice(1);
  }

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
    // A local file preview cannot reliably call a cross-origin AJAX endpoint.
    // In that mode, use the form's native POST action instead.
    if (window.location.protocol === 'file:') return;

    const status = form.querySelector('[data-form-status]');
    const submitButton = form.querySelector('[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (submitButton?.disabled) return;
      if (submitButton) submitButton.disabled = true;
      form.setAttribute('aria-busy', 'true');
      status.dataset.state = 'sending';
      status.textContent = translateDynamic('Müraciət göndərilir...');

      try {
        const response = await fetch(form.dataset.endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const result = await response.json();
        const succeeded = result.success === true || result.success === 'true';
        if (!response.ok || !succeeded) throw new Error('Contact form submission failed');

        form.reset();
        status.dataset.state = 'success';
        status.textContent = translateDynamic('Müraciətiniz qəbul edildi.');
      } catch (error) {
        status.dataset.state = 'error';
        status.textContent = translateDynamic('Müraciəti göndərmək mümkün olmadı. Zəhmət olmasa, bir az sonra yenidən cəhd edin.');
      } finally {
        if (submitButton) submitButton.disabled = false;
        form.removeAttribute('aria-busy');
      }
    });
  });
});
