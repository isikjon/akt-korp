(() => {
  'use strict';

  const translations = {
    en: {
      skip: 'Skip to content', menuOpen: 'Open navigation', menuClose: 'Close navigation', navLabel: 'Main navigation', languageLabel: 'Choose language', brandHome: 'AKT CORP home', backTop: 'Back to top', visualLabel: 'AKT CORP geometric brand mark', navAbout: 'About', navActivities: 'Activities', navCompany: 'Company details', navContact: 'Contact', contactUs: 'Contact us', heroEyebrow: 'Official corporate information', heroSubtitle: 'Uzbekistan-Based Limited Liability Company', manifesto: 'Professionalism. Reliability. Responsibility.', heroDescription: 'A company registered in the Republic of Uzbekistan. This website presents verified corporate information and official company details.', aboutCompany: 'About company', heroBottom: 'Registered in the Republic of Uzbekistan', principleOne: 'Professionalism', principleTwo: 'Reliability', principleThree: 'Responsibility', aboutEyebrow: 'About the company', aboutTitle: 'A clear corporate identity.<br><em>Built on responsibility.</em>', aboutLead: 'AKT CORP is a limited liability company established and registered in the Republic of Uzbekistan.', aboutBody: 'The company was registered on December 16, 2021. We provide this official website as a reliable source of verified company information for partners, service providers and corporate verification.', viewDetails: 'View company details', activitiesEyebrow: 'Business activities', activitiesTitle: 'Focused on<br>what we do.', activitiesBody: 'Verified information about the company’s business activities will be published here once confirmed.', activitiesStatus: 'Company activities', activitiesPending: 'Information to be confirmed', activitiesNote: 'We publish only accurate, confirmed information. Specific business activities will be added after verification.', companyEyebrow: 'Corporate record', companyTitle: 'Company information', companyIntro: 'Official registration details for AKT CORP.', recordLabel: 'LEGAL ENTITY RECORD', fieldCompany: 'Company name', fieldLegal: 'Legal business name', fieldType: 'Company type', typeLLC: 'Limited Liability Company (LLC)', fieldTax: 'Tax Identification Number', fieldRegistered: 'Registration date', registrationDate: 'December 16, 2021', fieldCountry: 'Country', country: 'Republic of Uzbekistan', fieldDuns: 'D‑U‑N‑S Number', fieldAddress: 'Registered address', pendingConfirmation: 'To be added after confirmation', recordFoot: 'Published corporate information. No personal documents are displayed.', contactEyebrow: 'Get in touch', contactTitle: 'Let’s start<br>a conversation.', contactBody: 'For business enquiries and corporate verification requests, please use the official contact details below.', contactEmail: 'Email', contactPhone: 'Telephone', contactAddress: 'Registered address', contactPending: 'To be confirmed', contactFootnote: 'Official contact information will be published after confirmation.', footerExplore: 'Explore', footerConnect: 'Connect', privacy: 'Privacy policy', footerCountry: 'Republic of Uzbekistan', footerRights: 'All rights reserved', privacyText: 'This website provides public corporate information. It does not request or collect personal information through forms. Basic technical data may be processed by your hosting provider to deliver the website. Contact details will be published once confirmed.', close: 'Close', pageTitle: 'AKT CORP — Official Corporate Website', metaDescription: 'AKT CORP is a limited liability company registered in the Republic of Uzbekistan on December 16, 2021.'
    },
    ru: {
      skip: 'Перейти к содержимому', menuOpen: 'Открыть навигацию', menuClose: 'Закрыть навигацию', navLabel: 'Основная навигация', languageLabel: 'Выбрать язык', brandHome: 'На главную AKT CORP', backTop: 'Наверх', visualLabel: 'Геометрический знак AKT CORP', navAbout: 'О компании', navActivities: 'Деятельность', navCompany: 'Реквизиты', navContact: 'Контакты', contactUs: 'Связаться с нами', heroEyebrow: 'Официальная информация о компании', heroSubtitle: 'Общество с ограниченной ответственностью, зарегистрированное в Узбекистане', manifesto: 'Профессионализм. Надёжность. Ответственность.', heroDescription: 'Компания зарегистрирована в Республике Узбекистан. На этом сайте представлены проверенная корпоративная информация и официальные сведения о компании.', aboutCompany: 'О компании', heroBottom: 'Зарегистрирована в Республике Узбекистан', principleOne: 'Профессионализм', principleTwo: 'Надёжность', principleThree: 'Ответственность', aboutEyebrow: 'О компании', aboutTitle: 'Понятная корпоративная идентичность.<br><em>Основанная на ответственности.</em>', aboutLead: 'AKT CORP — общество с ограниченной ответственностью, учреждённое и зарегистрированное в Республике Узбекистан.', aboutBody: 'Компания зарегистрирована 16 декабря 2021 года. Этот официальный сайт служит достоверным источником проверенных сведений о компании для партнёров, поставщиков услуг и корпоративной верификации.', viewDetails: 'Посмотреть реквизиты', activitiesEyebrow: 'Направления деятельности', activitiesTitle: 'Сосредоточены<br>на своей работе.', activitiesBody: 'Проверенная информация о направлениях деятельности компании будет опубликована после подтверждения.', activitiesStatus: 'Деятельность компании', activitiesPending: 'Информация уточняется', activitiesNote: 'Мы публикуем только точную и подтверждённую информацию. Конкретные направления деятельности будут добавлены после проверки.', companyEyebrow: 'Корпоративные сведения', companyTitle: 'Информация о компании', companyIntro: 'Официальные регистрационные сведения AKT CORP.', recordLabel: 'СВЕДЕНИЯ О ЮРИДИЧЕСКОМ ЛИЦЕ', fieldCompany: 'Название компании', fieldLegal: 'Юридическое наименование', fieldType: 'Тип компании', typeLLC: 'Общество с ограниченной ответственностью (ООО)', fieldTax: 'Идентификационный номер налогоплательщика', fieldRegistered: 'Дата регистрации', registrationDate: '16 декабря 2021 года', fieldCountry: 'Страна', country: 'Республика Узбекистан', fieldDuns: 'Номер D‑U‑N‑S', fieldAddress: 'Юридический адрес', pendingConfirmation: 'Будет добавлено после подтверждения', recordFoot: 'Опубликованы корпоративные сведения. Персональные документы не размещаются.', contactEyebrow: 'Свяжитесь с нами', contactTitle: 'Давайте начнём<br>общение.', contactBody: 'По вопросам сотрудничества и корпоративной верификации используйте официальные контакты ниже.', contactEmail: 'Электронная почта', contactPhone: 'Телефон', contactAddress: 'Юридический адрес', contactPending: 'Уточняется', contactFootnote: 'Официальные контактные данные будут опубликованы после подтверждения.', footerExplore: 'Разделы', footerConnect: 'Связаться', privacy: 'Политика конфиденциальности', footerCountry: 'Республика Узбекистан', footerRights: 'Все права защищены', privacyText: 'Этот сайт содержит общедоступную корпоративную информацию. Формы для запроса или сбора персональных данных отсутствуют. Хостинг-провайдер может обрабатывать базовые технические данные для работы сайта. Контактные данные будут опубликованы после подтверждения.', close: 'Закрыть', pageTitle: 'AKT CORP — официальный корпоративный сайт', metaDescription: 'AKT CORP — общество с ограниченной ответственностью, зарегистрированное в Республике Узбекистан 16 декабря 2021 года.'
    },
    uz: {
      skip: 'Asosiy mazmunga o‘tish', menuOpen: 'Navigatsiyani ochish', menuClose: 'Navigatsiyani yopish', navLabel: 'Asosiy navigatsiya', languageLabel: 'Tilni tanlash', brandHome: 'AKT CORP bosh sahifasi', backTop: 'Yuqoriga', visualLabel: 'AKT CORP geometrik belgisi', navAbout: 'Kompaniya haqida', navActivities: 'Faoliyat', navCompany: 'Rekvizitlar', navContact: 'Aloqa', contactUs: 'Bog‘lanish', heroEyebrow: 'Kompaniya haqida rasmiy ma’lumot', heroSubtitle: 'O‘zbekistonda ro‘yxatdan o‘tgan mas’uliyati cheklangan jamiyat', manifesto: 'Kasbiylik. Ishonchlilik. Mas’uliyat.', heroDescription: 'O‘zbekiston Respublikasida ro‘yxatdan o‘tgan kompaniya. Ushbu saytda kompaniya haqida tasdiqlangan korporativ ma’lumotlar va rasmiy rekvizitlar berilgan.', aboutCompany: 'Kompaniya haqida', heroBottom: 'O‘zbekiston Respublikasida ro‘yxatdan o‘tgan', principleOne: 'Kasbiylik', principleTwo: 'Ishonchlilik', principleThree: 'Mas’uliyat', aboutEyebrow: 'Kompaniya haqida', aboutTitle: 'Aniq korporativ qiyofa.<br><em>Mas’uliyat asosida.</em>', aboutLead: 'AKT CORP — O‘zbekiston Respublikasida tashkil etilgan va ro‘yxatdan o‘tgan mas’uliyati cheklangan jamiyat.', aboutBody: 'Kompaniya 2021-yil 16-dekabrda ro‘yxatdan o‘tgan. Ushbu rasmiy veb-sayt hamkorlar, xizmat ko‘rsatuvchilar va korporativ tekshiruv uchun kompaniya haqidagi tasdiqlangan ma’lumotlarning ishonchli manbai hisoblanadi.', viewDetails: 'Kompaniya rekvizitlari', activitiesEyebrow: 'Faoliyat yo‘nalishlari', activitiesTitle: 'O‘z ishimizga<br>e’tibor qaratamiz.', activitiesBody: 'Kompaniyaning faoliyat yo‘nalishlari haqidagi tasdiqlangan ma’lumotlar aniqlashtirilgach e’lon qilinadi.', activitiesStatus: 'Kompaniya faoliyati', activitiesPending: 'Ma’lumot tasdiqlanishi kutilmoqda', activitiesNote: 'Faqat aniq va tasdiqlangan ma’lumotlarni e’lon qilamiz. Faoliyatning muayyan yo‘nalishlari tekshiruvdan so‘ng qo‘shiladi.', companyEyebrow: 'Korporativ ma’lumot', companyTitle: 'Kompaniya haqida ma’lumot', companyIntro: 'AKT CORP kompaniyasining rasmiy ro‘yxatdan o‘tish ma’lumotlari.', recordLabel: 'YURIDIK SHAXS MA’LUMOTLARI', fieldCompany: 'Kompaniya nomi', fieldLegal: 'Yuridik nomi', fieldType: 'Kompaniya turi', typeLLC: 'Mas’uliyati cheklangan jamiyat (MChJ)', fieldTax: 'Soliq to‘lovchining identifikatsiya raqami', fieldRegistered: 'Ro‘yxatdan o‘tgan sana', registrationDate: '2021-yil 16-dekabr', fieldCountry: 'Mamlakat', country: 'O‘zbekiston Respublikasi', fieldDuns: 'D‑U‑N‑S raqami', fieldAddress: 'Yuridik manzil', pendingConfirmation: 'Tasdiqlangach qo‘shiladi', recordFoot: 'Korporativ ma’lumotlar e’lon qilindi. Shaxsiy hujjatlar ko‘rsatilmaydi.', contactEyebrow: 'Biz bilan bog‘laning', contactTitle: 'Muloqotni<br>boshlaylik.', contactBody: 'Hamkorlik va korporativ tekshiruv bo‘yicha rasmiy aloqa ma’lumotlaridan foydalaning.', contactEmail: 'Elektron pochta', contactPhone: 'Telefon', contactAddress: 'Yuridik manzil', contactPending: 'Tasdiqlanishi kutilmoqda', contactFootnote: 'Rasmiy aloqa ma’lumotlari tasdiqlangach e’lon qilinadi.', footerExplore: 'Bo‘limlar', footerConnect: 'Aloqa', privacy: 'Maxfiylik siyosati', footerCountry: 'O‘zbekiston Respublikasi', footerRights: 'Barcha huquqlar himoyalangan', privacyText: 'Ushbu saytda ochiq korporativ ma’lumotlar beriladi. Shaxsiy ma’lumotlarni so‘rash yoki yig‘ish uchun shakllar mavjud emas. Saytni ishlatish uchun hosting provayderi asosiy texnik ma’lumotlarni qayta ishlashi mumkin. Aloqa ma’lumotlari tasdiqlangach e’lon qilinadi.', close: 'Yopish', pageTitle: 'AKT CORP — Rasmiy korporativ veb-sayt', metaDescription: 'AKT CORP — 2021-yil 16-dekabrda O‘zbekiston Respublikasida ro‘yxatdan o‘tgan mas’uliyati cheklangan jamiyat.'
    }
  };

  const languageButtons = [...document.querySelectorAll('[data-lang]')];
  const nav = document.querySelector('.primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const privacyDialog = document.querySelector('.privacy-dialog');
  const privacyOpen = document.querySelector('.privacy-trigger');
  const privacyClose = document.querySelector('.dialog-close');
  const privacyOk = document.querySelector('.dialog-ok');
  document.body.classList.add('js-enabled');

  function setLanguage(language) {
    const selected = translations[language] ? language : 'en';
    document.documentElement.lang = selected;
    document.title = translations[selected].pageTitle;
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    description.content = translations[selected].metaDescription;
    ogTitle.content = translations[selected].pageTitle;
    ogDescription.content = translations[selected].metaDescription;
    ogLocale.content = { en: 'en_US', ru: 'ru_RU', uz: 'uz_UZ' }[selected];
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = translations[selected][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria;
      element.setAttribute('aria-label', translations[selected][key]);
    });
    menuToggle.setAttribute('aria-label', translations[selected][menuToggle.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen']);
    languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === selected)));
    try { localStorage.setItem('aktcorp-language', selected); } catch (_) { /* Storage may be disabled. */ }
  }

  let savedLanguage = 'en';
  try { savedLanguage = localStorage.getItem('aktcorp-language') || 'en'; } catch (_) { /* Use English when storage is unavailable. */ }
  setLanguage(savedLanguage);
  languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', translations[document.documentElement.lang][open ? 'menuClose' : 'menuOpen']);
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', translations[document.documentElement.lang].menuOpen);
  }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  function closePrivacyDialog() {
    if (privacyDialog.open) privacyDialog.close();
    document.body.classList.remove('dialog-open');
  }
  privacyOpen.addEventListener('click', () => {
    if (typeof privacyDialog.showModal === 'function') {
      privacyDialog.showModal();
      document.body.classList.add('dialog-open');
    }
  });
  privacyClose.addEventListener('click', closePrivacyDialog);
  privacyOk.addEventListener('click', closePrivacyDialog);
  privacyDialog.addEventListener('click', (event) => {
    if (event.target === privacyDialog) closePrivacyDialog();
  });
  privacyDialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
})();
