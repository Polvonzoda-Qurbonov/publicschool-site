(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const backdrop = document.querySelector('.nav-backdrop');
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const scrollTopButton = document.querySelector('.scroll-top');
  const toast = document.querySelector('#site-toast');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setMenu = (open) => {
    if (!menuButton || !navigation || !backdrop) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
    navigation.classList.toggle('open', open);
    backdrop.classList.toggle('visible', open);
    document.body.classList.toggle('nav-open', open);
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  backdrop?.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (window.innerWidth > 1080 || !navigation?.classList.contains('open')) return;
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) setMenu(false);
  });

  const updateScrollState = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 16);
    scrollTopButton?.classList.toggle('visible', y > 560);
  };
  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
  scrollTopButton?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${visible.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-20% 0px -62% 0px', threshold: [0, .2, .5] });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .1, rootMargin: '0px 0px -40px' });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const faqButtons = [...document.querySelectorAll('.faq-question')];
  const openFaq = (button) => {
    faqButtons.forEach((item) => {
      const isTarget = item === button;
      const answer = document.getElementById(item.getAttribute('aria-controls'));
      item.setAttribute('aria-expanded', String(isTarget));
      if (answer) answer.hidden = !isTarget;
    });
  };
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const wasOpen = button.getAttribute('aria-expanded') === 'true';
      if (wasOpen) {
        button.setAttribute('aria-expanded', 'false');
        const answer = document.getElementById(button.getAttribute('aria-controls'));
        if (answer) answer.hidden = true;
      } else openFaq(button);
    });
  });

  const translations = {
    uz: {
      navHome: 'Bosh sahifa', navAbout: 'Maktab haqida', navPrograms: 'Ta’lim dasturlari',
      navTeachers: 'O‘qituvchilar', navNews: 'Yangiliklar', navContact: 'Bog‘lanish',
      apply: 'Qabulga ariza', heroEyebrow: 'Bilim. Qadriyat. Kelajak.',
      heroTitle: 'Farzandingiz kelajagi uchun <em>mustahkam poydevor</em>',
      heroLead: 'Zamonaviy ta’lim, xavfsiz muhit va har bir o‘quvchining qobiliyatini ochishga qaratilgan individual yondashuv.',
      learnMore: 'Maktab haqida', trustOneTitle: 'Kichik sinflar', trustOneText: 'E’tibor markazida — bola',
      trustTwoTitle: 'Ochiq muloqot', trustTwoText: 'Ota-ona bilan hamkorlik',
      trustThreeTitle: 'Xavfsiz muhit', trustThreeText: 'G‘amxo‘rlik va nazorat',
      qualityTitle: 'Sifatli ta’lim', qualityText: 'Hayot uchun zarur ko‘nikmalar',
      admissionOpen: 'Qabul bo‘yicha ma’lumot', contactUs: 'Biz bilan bog‘laning'
    },
    ru: {
      navHome: 'Главная', navAbout: 'О школе', navPrograms: 'Программы', navTeachers: 'Учителя',
      navNews: 'Новости', navContact: 'Контакты', apply: 'Подать заявку',
      heroEyebrow: 'Знания. Ценности. Будущее.',
      heroTitle: 'Надёжная основа для <em>будущего вашего ребёнка</em>',
      heroLead: 'Современное образование, безопасная среда и индивидуальный подход, раскрывающий способности каждого ученика.',
      learnMore: 'О школе', trustOneTitle: 'Небольшие классы', trustOneText: 'В центре внимания — ребёнок',
      trustTwoTitle: 'Открытый диалог', trustTwoText: 'Партнёрство с родителями',
      trustThreeTitle: 'Безопасная среда', trustThreeText: 'Забота и контроль',
      qualityTitle: 'Качественное обучение', qualityText: 'Навыки для жизни',
      admissionOpen: 'Информация о приёме', contactUs: 'Свяжитесь с нами'
    },
    en: {
      navHome: 'Home', navAbout: 'About', navPrograms: 'Programs', navTeachers: 'Teachers',
      navNews: 'News', navContact: 'Contact', apply: 'Apply now',
      heroEyebrow: 'Knowledge. Values. Future.',
      heroTitle: 'A strong foundation for <em>your child’s future</em>',
      heroLead: 'Modern education, a safe environment and an individual approach designed to unlock every student’s potential.',
      learnMore: 'About school', trustOneTitle: 'Small classes', trustOneText: 'Every child is seen',
      trustTwoTitle: 'Open dialogue', trustTwoText: 'Partnership with parents',
      trustThreeTitle: 'Safe environment', trustThreeText: 'Care and supervision',
      qualityTitle: 'Quality education', qualityText: 'Essential life skills',
      admissionOpen: 'Admissions information', contactUs: 'Contact our team'
    }
  };

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove('visible'), 3300);
  };

  document.querySelectorAll('.lang-button').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      const dictionary = translations[lang];
      if (!dictionary) return;
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-i18n]').forEach((element) => {
        const value = dictionary[element.dataset.i18n];
        if (value) element.innerHTML = value;
      });
      document.querySelectorAll('.lang-button').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      try { localStorage.setItem('publicSchoolLanguage', lang); } catch (_) { /* storage can be unavailable */ }
      if (lang !== 'uz') {
        showToast(lang === 'ru'
          ? 'Основные элементы переведены. Полный контент должен быть утверждён школой.'
          : 'Core interface translated. Full content requires school approval.');
      }
    });
  });
  try {
    const savedLanguage = localStorage.getItem('publicSchoolLanguage');
    document.querySelector(`.lang-button[data-lang="${savedLanguage}"]`)?.click();
  } catch (_) { /* keep Uzbek as the default */ }

  const form = document.querySelector('#admission-form');
  const phoneInput = document.querySelector('#phone');
  const birthDateInput = document.querySelector('#birth-date');
  const status = document.querySelector('#form-status');
  let submitting = false;

  if (birthDateInput) birthDateInput.max = new Date().toISOString().slice(0, 10);

  const phoneDigits = (value) => value.replace(/\D/g, '').replace(/^998/, '').slice(0, 9);
  const formatPhone = (value) => {
    const digits = phoneDigits(value);
    const parts = [];
    if (digits.length) parts.push(digits.slice(0, 2));
    if (digits.length > 2) parts.push(digits.slice(2, 5));
    if (digits.length > 5) parts.push(digits.slice(5, 7));
    if (digits.length > 7) parts.push(digits.slice(7, 9));
    return `+998${parts.length ? ` ${parts.join(' ')}` : ''}`;
  };
  phoneInput?.addEventListener('input', () => { phoneInput.value = formatPhone(phoneInput.value); });

  const setError = (input, message) => {
    const wrapper = input.closest('.field, .consent-field');
    const error = wrapper?.querySelector('.field-error');
    wrapper?.classList.toggle('invalid', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
  };

  const validateField = (input) => {
    if (input.disabled) return true;
    const value = input.type === 'checkbox' ? input.checked : input.value.trim();
    let message = '';
    if (input.required && !value) message = input.type === 'checkbox' ? 'Davom etish uchun rozilik kerak.' : 'Bu maydonni to‘ldiring.';
    else if (input.id === 'phone' && phoneDigits(input.value).length !== 9) message = 'Telefonni +998 90 123 45 67 formatida kiriting.';
    else if ((input.id === 'parent-name' || input.id === 'child-name') && input.value.trim().length < 2) message = 'Kamida 2 ta belgi kiriting.';
    else if (input.id === 'telegram' && input.value && !/^@[A-Za-z0-9_]{5,32}$/.test(input.value.trim())) message = 'Masalan: @username';
    else if (input.id === 'birth-date' && input.value && input.value > new Date().toISOString().slice(0, 10)) message = 'Kelajakdagi sana qabul qilinmaydi.';
    setError(input, message);
    return !message;
  };

  form?.querySelectorAll('input, select, textarea').forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.invalid')) validateField(input);
    });
    input.addEventListener('change', () => validateField(input));
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitting) return;
    const fields = [...form.querySelectorAll('input, select, textarea')];
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      status.textContent = 'Iltimos, belgilangan maydonlarni to‘g‘rilang.';
      status.className = 'form-status error';
      form.querySelector('.invalid input, .invalid select, .invalid textarea')?.focus();
      return;
    }

    submitting = true;
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.querySelector('span').textContent = 'Tekshirilmoqda…';
    status.textContent = '';

    window.setTimeout(() => {
      // TODO: Replace this demo state with a secure fetch() call to the production backend.
      status.textContent = 'Ma’lumotlar to‘g‘ri. Hozircha backend ulanmagan, shu sabab ariza yuborilmadi.';
      status.className = 'form-status warning';
      submitButton.disabled = false;
      submitButton.querySelector('span').textContent = 'Arizani tekshirish';
      submitting = false;
    }, 650);
  });

  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();
})();
