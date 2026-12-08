const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const languageSelect = document.querySelector('#language');
const translatedElements = document.querySelectorAll('[data-i18n]');
const slideshowImage = document.querySelector('.slideshow-image');
const slideshowStage = document.querySelector('.slideshow-stage');
const slideshowCount = document.querySelector('.slideshow-count');
const slideshowToggle = document.querySelector('.slideshow-toggle');
const slides = Array.from(document.querySelectorAll('.project-photo')).map((figure) => {
  const image = figure.querySelector('img');
  return {
    src: image.getAttribute('src'),
    altKey: image.dataset.i18nAlt,
    stageKey: figure.querySelector('figcaption [data-i18n]').dataset.i18n
  };
});
let slideIndex = 0;
let slideshowPlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const german = {};

translatedElements.forEach((element) => {
  german[element.dataset.i18n] = element.textContent;
});
document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
  german[element.dataset.i18nAlt] = element.alt;
});

const translations = {
  de: {
    ...german,
    homeLabel: 'SolarTeamService – zur Startseite',
    navigationLabel: 'Hauptnavigation',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    slideshowLabel: 'Projektbilder',
    slidePrevious: 'Vorheriges Bild',
    slideNext: 'Nächstes Bild',
    slidePause: 'Diashow pausieren',
    slidePlay: 'Diashow abspielen',
    slideCount: 'Bild {current} von {total}',
    pageTitle: 'SolarTeamService | Abbruch & Rückbau',
    description: 'SolarTeamService – Ihr Ansprechpartner für Abbruch, Rückbau und Entrümpelung.'
  },
  bg: {
    brandSubtitle: 'СЪБАРЯНЕ И ДЕМОНТАЖ',
    languageLabel: 'Изберете език',
    navServices: 'Услуги',
    navProjects: 'Проекти',
    navProcess: 'Как работим',
    navContact: 'Контакт',
    navInquiry: 'Запитване за проект',
    heroEyebrow: 'МЯСТО ЗА НОВОТО',
    heroLine1: 'Премахваме старото.',
    heroLine2: 'За да създадем',
    heroLine3: 'място за новото.',
    heroDescription: 'Събаряне, демонтаж или разчистване: създаваме пространство за следващия ви проект.',
    heroCta: 'Да обсъдим проекта',
    servicesCta: 'Нашите услуги',
    service1: 'Събаряне',
    service2: 'Демонтаж',
    service3: 'Разчистване',
    service4: 'Пълен вътрешен демонтаж',
    discover: 'НАУЧЕТЕ ПОВЕЧЕ',
    servicesEyebrow: 'НАШИТЕ УСЛУГИ',
    servicesTitle1: 'Демонтажът е',
    servicesTitle2: 'начало на нещо ново.',
    servicesIntro: 'Всеки проект започва с идея. Ние ви помагаме да създадете необходимото пространство за нея.',
    card1: '01 / УСЛУГА',
    card2: '02 / УСЛУГА',
    card3: '03 / УСЛУГА',
    card4: '04 / УСЛУГА',
    service1Description: 'Когато старото трябва да отстъпи място: събаряне за вашия проект.',
    service2Description: 'Демонтаж на съществуващи конструкции и подготовка на пространства за ново предназначение.',
    service3Description: 'Освобождаване на помещения и площи от ненужни вещи.',
    service4Description: 'Пълен вътрешен демонтаж и подготовка на помещенията за бъдещо използване.',
    otherProject: 'Имате друг проект?',
    talkToUs: 'Свържете се с нас',
    projectsEyebrow: 'ПОГЛЕД КЪМ ПРОЕКТ',
    projectsTitle1: 'Един проект.',
    projectsTitle2: 'Преди и след.',
    projectsIntro: 'Поглед към състоянието преди и след нашата работа. Изберете снимка за по-голям изглед.',
    beforeStage: 'Преди работата',
    afterStage: 'След нашата работа',
    beforeLabel: 'ПРЕДИ НАЧАЛОТО',
    afterLabel: 'СЛЕД РАБОТАТА',
    photo1Alt: 'Голямо помещение с плочки и колони преди започване на работата',
    photo2Alt: 'Голямо помещение с прозорци и колона преди започване на работата',
    photo3Alt: 'Стена с плочки и отвор за врата преди започване на работата',
    photo4Alt: 'Отвор за врата към малко помещение с прозорец преди започване на работата',
    photo5Alt: 'Помещение с плочки и отворена врата преди започване на работата',
    photo6Alt: 'Стена с плочки, прозорец и радиатор преди започване на работата',
    afterPhoto1Alt: 'Помещение с открит под и открити стени след работата',
    afterPhoto2Alt: 'Помещение с открит под и отвор в стената след работата',
    processEyebrow: 'КАК РАБОТИМ',
    processTitle1: 'Добрият проект',
    processTitle2: 'започва с разговор.',
    processIntro: 'Всеки проект е различен. Разкажете ни за вашите планове и заедно ще обсъдим следващите стъпки.',
    contactCta: 'Свържете се с нас',
    step1Title: 'Разкажете за проекта',
    step1Description: 'Какво трябва да се направи? Споделете с нас основните подробности за вашия проект.',
    step2Title: 'Обсъждаме детайлите',
    step2Description: 'Отговаряме на въпросите ви и обсъждаме обхвата и следващите стъпки.',
    step3Title: 'Планираме заедно',
    step3Description: 'Уточняваме по-нататъшните действия според вашия проект.',
    contactEyebrow: 'ВАШИЯТ ПРОЕКТ',
    contactTitle1: 'Готови ли сте за',
    contactTitle2: 'следващата стъпка?',
    contactIntro: 'Планирате събаряне, демонтаж или разчистване? Ще се радваме да научим повече за вашия проект.',
    contactPhone: 'ТЕЛЕФОН',
    contactEmail: 'ИМЕЙЛ',
    contactAddress: 'АДРЕС',
    serviceAreaLabel: 'РАЙОН НА РАБОТА',
    serviceArea: 'До 100 км в радиус от Weinheim',
    goodToKnow: 'ПОЛЕЗНО Е ДА ЗНАЕТЕ',
    inquiryTitle: 'Какво планирате?',
    inquiryIntro: 'За първоначално запитване е полезна следната информация:',
    inquiry1: 'Вид и обхват на проекта',
    inquiry2: 'Местоположение на проекта',
    inquiry3: 'Желан период',
    inquiry4: 'Вашите данни за контакт',
    inquiryNotice: 'За запитване или среща ни се обадете или ни изпратете имейл.',
    footerTagline: 'Място за това, което предстои.',
    footerNav: 'НАВИГАЦИЯ',
    footerLegal: 'ПРАВНА ИНФОРМАЦИЯ',
    footerImpressum: 'Правна информация (на немски)',
    footerPrivacy: 'Политика за поверителност (на немски)',
    backToTop: 'НАГОРЕ',
    homeLabel: 'SolarTeamService – към началото',
    navigationLabel: 'Основна навигация',
    menuOpen: 'Отвори менюто',
    menuClose: 'Затвори менюто',
    slideshowLabel: 'Снимки от проекта',
    slidePrevious: 'Предишна снимка',
    slideNext: 'Следваща снимка',
    slidePause: 'Спиране на слайдшоуто',
    slidePlay: 'Пускане на слайдшоуто',
    slideCount: 'Снимка {current} от {total}',
    pageTitle: 'SolarTeamService | Събаряне и демонтаж',
    description: 'SolarTeamService – събаряне, демонтаж и разчистване.'
  },
  en: {
    brandSubtitle: 'DEMOLITION & DISMANTLING',
    languageLabel: 'Choose language',
    navServices: 'Services',
    navProjects: 'Projects',
    navProcess: 'How we work',
    navContact: 'Contact',
    navInquiry: 'Discuss a project',
    heroEyebrow: 'SPACE FOR WHAT COMES NEXT',
    heroLine1: 'Out with the old.',
    heroLine2: 'Making room',
    heroLine3: 'for what comes next.',
    heroDescription: 'Demolition, dismantling or clearance: we create space for your next project.',
    heroCta: 'Discuss your project',
    servicesCta: 'Our services',
    service1: 'Demolition',
    service2: 'Dismantling',
    service3: 'Clearance',
    service4: 'Interior strip-out',
    discover: 'DISCOVER MORE',
    servicesEyebrow: 'OUR SERVICES',
    servicesTitle1: 'Dismantling is the',
    servicesTitle2: 'start of something new.',
    servicesIntro: 'Every project begins with an idea. We help you create the space to bring it to life.',
    card1: '01 / SERVICE',
    card2: '02 / SERVICE',
    card3: '03 / SERVICE',
    card4: '04 / SERVICE',
    service1Description: 'When the old needs to make way: demolition work for your project.',
    service2Description: 'Dismantling existing structures and preparing spaces for their next use.',
    service3Description: 'Clearing rooms and spaces of items that are no longer needed.',
    service4Description: 'Stripping out interiors and preparing spaces for their next use.',
    otherProject: 'Have a different project in mind?',
    talkToUs: 'Talk to us',
    projectsEyebrow: 'A LOOK AT A PROJECT',
    projectsTitle1: 'One project.',
    projectsTitle2: 'Before and after.',
    projectsIntro: 'A look at the space before and after our work. Select an image for a larger view.',
    beforeStage: 'Before the work',
    afterStage: 'After our work',
    beforeLabel: 'BEFORE WORK',
    afterLabel: 'AFTER THE WORK',
    photo1Alt: 'Large tiled room with columns before work begins',
    photo2Alt: 'Large room with windows and a column before work begins',
    photo3Alt: 'Tiled wall with a doorway before work begins',
    photo4Alt: 'Doorway to a small room with a window before work begins',
    photo5Alt: 'Tiled room with an open door before work begins',
    photo6Alt: 'Tiled wall with a window and radiator before work begins',
    afterPhoto1Alt: 'Room with exposed floor and walls after the work',
    afterPhoto2Alt: 'Room with exposed floor and a wall opening after the work',
    processEyebrow: 'HOW WE WORK',
    processTitle1: 'A good project',
    processTitle2: 'starts with a conversation.',
    processIntro: 'Every project is different. Tell us what you have in mind and we will discuss the next steps together.',
    contactCta: 'Get in touch',
    step1Title: 'Tell us about your project',
    step1Description: 'What needs to be done? Share the key details of your project with us.',
    step2Title: 'Discuss the details',
    step2Description: 'We address your questions and discuss the scope and next steps.',
    step3Title: 'Plan together',
    step3Description: 'We agree on the way forward based on your project.',
    contactEyebrow: 'YOUR PROJECT',
    contactTitle1: 'Ready for the',
    contactTitle2: 'next step?',
    contactIntro: 'Planning demolition, dismantling or clearance? We look forward to hearing more about your project.',
    contactPhone: 'PHONE',
    contactEmail: 'EMAIL',
    contactAddress: 'ADDRESS',
    serviceAreaLabel: 'SERVICE AREA',
    serviceArea: 'Within a radius of up to 100 km from Weinheim',
    goodToKnow: 'GOOD TO KNOW',
    inquiryTitle: 'What are you planning?',
    inquiryIntro: 'The following information is helpful for an initial enquiry:',
    inquiry1: 'Type and scope of the project',
    inquiry2: 'Project location',
    inquiry3: 'Preferred timeframe',
    inquiry4: 'Your contact details',
    inquiryNotice: 'For an enquiry or appointment, call us or send us an email.',
    footerTagline: 'Space for what comes next.',
    footerNav: 'NAVIGATION',
    footerLegal: 'LEGAL',
    footerImpressum: 'Legal notice (German)',
    footerPrivacy: 'Privacy policy (German)',
    backToTop: 'BACK TO TOP',
    homeLabel: 'SolarTeamService – back to the start',
    navigationLabel: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    slideshowLabel: 'Project photos',
    slidePrevious: 'Previous photo',
    slideNext: 'Next photo',
    slidePause: 'Pause slideshow',
    slidePlay: 'Play slideshow',
    slideCount: 'Photo {current} of {total}',
    pageTitle: 'SolarTeamService | Demolition & Dismantling',
    description: 'SolarTeamService – demolition, dismantling and clearance.'
  }
};

function updateMenuLabel() {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-label', translations[languageSelect.value][isOpen ? 'menuClose' : 'menuOpen']);
}

function updateSlideshow() {
  const text = translations[languageSelect.value];
  const slide = slides[slideIndex];
  slideshowImage.src = slide.src;
  slideshowImage.alt = text[slide.altKey];
  slideshowStage.textContent = text[slide.stageKey];
  slideshowCount.textContent = `${slideIndex + 1} / ${slides.length}`;
  slideshowCount.setAttribute('aria-label', text.slideCount.replace('{current}', slideIndex + 1).replace('{total}', slides.length));
  const toggleLabel = text[slideshowPlaying ? 'slidePause' : 'slidePlay'];
  slideshowToggle.setAttribute('aria-label', toggleLabel);
  slideshowToggle.title = toggleLabel;
  slideshowToggle.textContent = slideshowPlaying ? 'Ⅱ' : '▶';
}

function setLanguage(language) {
  const text = translations[language];
  document.documentElement.lang = language;
  document.title = text.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', text.description);
  translatedElements.forEach((element) => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.alt = text[element.dataset.i18nAlt];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', text[element.dataset.i18nAria]);
  });
  navigation.setAttribute('aria-label', text.navigationLabel);
  languageSelect.setAttribute('aria-label', text.languageLabel);
  languageSelect.value = language;
  updateMenuLabel();
  updateSlideshow();
}

const initialLanguage = new URLSearchParams(window.location.search).get('lang');
setLanguage(Object.prototype.hasOwnProperty.call(translations, initialLanguage) ? initialLanguage : 'de');
languageSelect.disabled = false;

if (slides.length > 1) {
  document.querySelector('.slideshow-controls').hidden = false;
  document.querySelector('.slideshow-previous').addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    slideshowPlaying = false;
    updateSlideshow();
  });
  document.querySelector('.slideshow-next').addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % slides.length;
    slideshowPlaying = false;
    updateSlideshow();
  });
  slideshowToggle.addEventListener('click', () => {
    slideshowPlaying = !slideshowPlaying;
    updateSlideshow();
  });
  window.setInterval(() => {
    if (slideshowPlaying && !document.hidden) {
      slideIndex = (slideIndex + 1) % slides.length;
      updateSlideshow();
    }
  }, 6000);
}

languageSelect.addEventListener('change', () => {
  const language = languageSelect.value;
  setLanguage(language);
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url.href);
  }
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
  updateMenuLabel();
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    updateMenuLabel();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
