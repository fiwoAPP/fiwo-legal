/*
 * FIWO legal pages - shared loader / renderer.
 *
 * Language: ?lang=xx  >  navigator.languages  >  'en'.
 * Theme:    localStorage 'fiwo-theme' (dark|light)  >  prefers-color-scheme.
 * Each page sets <body data-page="hub|privacy|terms">. Locale data lives in
 * locales/<lang>.js and registers itself on window.FIWO_LEGAL[<lang>].
 * Text is always inserted as escaped text; only the tokens below and plain
 * https:// URLs become links.
 */
(function () {
  'use strict';

  // Single source for the entity details used by every translation.
  var LEGAL_CONFIG = {
    app: 'FIWO',
    controller: 'Sergen ALTINÖZ',
    address: 'Saraylar Mh 464 Sk No:1 Kat:7 D:12 Merkezefendi, Denizli - 20010 Türkiye (TR)',
    phone: '+90 850 335 03 62',
    email: 'fiwoapp.support@gmail.com'
  };

  // Order of the language switcher (native names).
  var LANGS = [
    ['en', 'English'], ['tr', 'Türkçe'], ['ru', 'Русский'], ['de', 'Deutsch'],
    ['es', 'Español'], ['fr', 'Français'], ['it', 'Italiano'],
    ['pt', 'Português'], ['pl', 'Polski'], ['nl', 'Nederlands'],
    ['uk', 'Українська'], ['hr', 'Hrvatski']
  ];
  var CODES = LANGS.map(function (l) { return l[0]; });
  var FALLBACK = 'en';
  var THEME_KEY = 'fiwo-theme';
  var DESKTOP = '(min-width: 960px)';

  // Interface-only labels (buttons, aria labels). Legal text stays in locales/.
  var CHROME = {
    en: { hub: 'Legal hub', pages: 'Legal pages', toDark: 'Switch to dark theme', toLight: 'Switch to light theme', copy: 'Copy email', copied: 'Copied!', print: 'Print / Save PDF', top: 'Back to top', govLabel: 'Governing language', govValue: 'English (legally binding)', support: 'Questions about privacy or these terms? Contact us.' },
    tr: { hub: 'Yasal merkez', pages: 'Yasal sayfalar', toDark: 'Koyu temaya geç', toLight: 'Açık temaya geç', copy: 'E-postayı kopyala', copied: 'Kopyalandı!', print: 'Yazdır / PDF kaydet', top: 'Başa dön', govLabel: 'Bağlayıcı dil', govValue: 'İngilizce (hukuken bağlayıcı)', support: 'Gizlilik veya bu koşullar hakkında sorunuz mu var? Bize yazın.' },
    ru: { hub: 'Правовой центр', pages: 'Правовые страницы', toDark: 'Включить тёмную тему', toLight: 'Включить светлую тему', copy: 'Скопировать e-mail', copied: 'Скопировано!', print: 'Печать / PDF', top: 'Наверх', govLabel: 'Язык, имеющий силу', govValue: 'Английский (юридически обязывающий)', support: 'Вопросы о конфиденциальности или условиях? Напишите нам.' },
    de: { hub: 'Rechtliches', pages: 'Rechtliche Seiten', toDark: 'Dunkles Design aktivieren', toLight: 'Helles Design aktivieren', copy: 'E-Mail kopieren', copied: 'Kopiert!', print: 'Drucken / Als PDF speichern', top: 'Nach oben', govLabel: 'Maßgebliche Sprache', govValue: 'Englisch (rechtlich verbindlich)', support: 'Fragen zum Datenschutz oder zu diesen Bedingungen? Schreiben Sie uns.' },
    es: { hub: 'Centro legal', pages: 'Páginas legales', toDark: 'Cambiar a tema oscuro', toLight: 'Cambiar a tema claro', copy: 'Copiar correo', copied: '¡Copiado!', print: 'Imprimir / Guardar PDF', top: 'Volver arriba', govLabel: 'Idioma vinculante', govValue: 'Inglés (jurídicamente vinculante)', support: '¿Preguntas sobre privacidad o estas condiciones? Escríbanos.' },
    fr: { hub: 'Espace juridique', pages: 'Pages juridiques', toDark: 'Passer au thème sombre', toLight: 'Passer au thème clair', copy: 'Copier l’e-mail', copied: 'Copié !', print: 'Imprimer / Enregistrer en PDF', top: 'Haut de page', govLabel: 'Langue faisant foi', govValue: 'Anglais (juridiquement contraignant)', support: 'Des questions sur la confidentialité ou ces conditions ? Écrivez-nous.' },
    it: { hub: 'Area legale', pages: 'Pagine legali', toDark: 'Passa al tema scuro', toLight: 'Passa al tema chiaro', copy: 'Copia e-mail', copied: 'Copiato!', print: 'Stampa / Salva PDF', top: 'Torna su', govLabel: 'Lingua prevalente', govValue: 'Inglese (giuridicamente vincolante)', support: 'Domande sulla privacy o su queste condizioni? Scrivici.' },
    pt: { hub: 'Centro legal', pages: 'Páginas legais', toDark: 'Mudar para tema escuro', toLight: 'Mudar para tema claro', copy: 'Copiar e-mail', copied: 'Copiado!', print: 'Imprimir / Guardar PDF', top: 'Voltar ao topo', govLabel: 'Língua vinculativa', govValue: 'Inglês (juridicamente vinculativo)', support: 'Dúvidas sobre privacidade ou estes termos? Contacte-nos.' },
    pl: { hub: 'Centrum prawne', pages: 'Strony prawne', toDark: 'Włącz motyw ciemny', toLight: 'Włącz motyw jasny', copy: 'Kopiuj e-mail', copied: 'Skopiowano!', print: 'Drukuj / Zapisz PDF', top: 'Do góry', govLabel: 'Język wiążący', govValue: 'Angielski (prawnie wiążący)', support: 'Pytania o prywatność lub te warunki? Napisz do nas.' },
    nl: { hub: 'Juridisch overzicht', pages: 'Juridische pagina’s', toDark: 'Donker thema inschakelen', toLight: 'Licht thema inschakelen', copy: 'E-mail kopiëren', copied: 'Gekopieerd!', print: 'Afdrukken / PDF opslaan', top: 'Naar boven', govLabel: 'Bindende taal', govValue: 'Engels (juridisch bindend)', support: 'Vragen over privacy of deze voorwaarden? Neem contact op.' },
    uk: { hub: 'Юридичний центр', pages: 'Юридичні сторінки', toDark: 'Увімкнути темну тему', toLight: 'Увімкнути світлу тему', copy: 'Скопіювати e-mail', copied: 'Скопійовано!', print: 'Друк / PDF', top: 'Угору', govLabel: 'Мова, що має силу', govValue: 'Англійська (юридично обов’язкова)', support: 'Питання щодо конфіденційності чи цих умов? Напишіть нам.' },
    hr: { hub: 'Pravno središte', pages: 'Pravne stranice', toDark: 'Uključi tamnu temu', toLight: 'Uključi svijetlu temu', copy: 'Kopiraj e-poštu', copied: 'Kopirano!', print: 'Ispis / Spremi PDF', top: 'Na vrh', govLabel: 'Mjerodavni jezik', govValue: 'Engleski (pravno obvezujući)', support: 'Pitanja o privatnosti ili ovim uvjetima? Pišite nam.' }
  };

  // Static inline icons (no user data inside).
  var ICON = {
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9V3.5h11V9M6.5 17.5h-2A1.5 1.5 0 0 1 3 16v-5.5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 1-1.5 1.5h-2"/><rect x="6.5" y="14" width="11" height="6.5" rx="1"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3.5H7A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h10a2.5 2.5 0 0 0 2.5-2.5V9L14 3.5z"/><path d="M14 3.5V9h5.5M8.5 13h7M8.5 16.5h5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'
  };

  function pickLanguage() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (param && CODES.indexOf(param.toLowerCase()) !== -1) {
      return param.toLowerCase();
    }
    var prefs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).toLowerCase().split('-')[0];
      if (CODES.indexOf(code) !== -1) return code;
    }
    return FALLBACK;
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Escaped text with tokens resolved and https URLs linked.
  function rich(text, ui) {
    var html = escapeHtml(text)
      .replace(/https?:\/\/[^\s)<]+/g, function (url) {
        return '<a href="' + url + '" rel="noopener" target="_blank">' + url + '</a>';
      })
      .replace(/\{\{app\}\}/g, escapeHtml(LEGAL_CONFIG.app))
      .replace(/\{\{controller\}\}/g, escapeHtml(LEGAL_CONFIG.controller))
      .replace(/\{\{date\}\}/g, escapeHtml(ui.effectiveDate))
      .replace(/\{\{storeTitle\}\}/g, escapeHtml(ui.storeTitle))
      .replace(/\{\{address\}\}/g, escapeHtml(LEGAL_CONFIG.address))
      .replace(/\{\{phone\}\}/g,
        '<a href="tel:' + escapeHtml(LEGAL_CONFIG.phone.replace(/\s/g, '')) + '">' +
        escapeHtml(LEGAL_CONFIG.phone) + '</a>')
      .replace(/\{\{email\}\}/g,
        '<a href="mailto:' + escapeHtml(LEGAL_CONFIG.email) + '">' +
        escapeHtml(LEGAL_CONFIG.email) + '</a>');
    return html;
  }

  function plain(text, ui) {
    return String(text)
      .replace(/\{\{app\}\}/g, LEGAL_CONFIG.app)
      .replace(/\{\{controller\}\}/g, LEGAL_CONFIG.controller)
      .replace(/\{\{date\}\}/g, ui.effectiveDate)
      .replace(/\{\{storeTitle\}\}/g, ui.storeTitle)
      .replace(/\{\{address\}\}/g, LEGAL_CONFIG.address)
      .replace(/\{\{phone\}\}/g, LEGAL_CONFIG.phone)
      .replace(/\{\{email\}\}/g, LEGAL_CONFIG.email);
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function pageUrl(file, lang) {
    return file + '?lang=' + encodeURIComponent(lang);
  }

  // ---------------------------------------------------------------- theme
  function storedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }

  function effectiveTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark' : 'light';
  }

  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = effectiveTheme() === 'dark' ? '#0b0b0b' : '#f6f9fc';
  }

  function updateThemeButton(btn, chrome) {
    var dark = effectiveTheme() === 'dark';
    btn.innerHTML = dark ? ICON.sun : ICON.moon;
    var label = dark ? chrome.toLight : chrome.toDark;
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  function renderThemeToggle(chrome) {
    var btn = el('button', 'icon-btn');
    btn.type = 'button';
    btn.id = 'theme-toggle';
    updateThemeButton(btn, chrome);
    btn.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }
      updateThemeButton(btn, chrome);
      syncThemeColor();
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () {
        if (!storedTheme()) { updateThemeButton(btn, chrome); syncThemeColor(); }
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
    return btn;
  }

  // ---------------------------------------------------------------- header
  function renderLanguageSelect(current, ui) {
    var wrap = el('label', 'lang-select');
    wrap.title = ui.languageLabel;
    wrap.innerHTML = ICON.globe + '<span class="sr-only">' + escapeHtml(ui.languageLabel) + '</span>';
    var select = el('select');
    select.id = 'lang-select';
    LANGS.forEach(function (l) {
      var opt = el('option');
      opt.value = l[0];
      opt.lang = l[0];
      opt.textContent = l[1];
      if (l[0] === current) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () {
      var params = new URLSearchParams(window.location.search);
      params.set('lang', select.value);
      window.location.href = window.location.pathname + '?' + params.toString() +
        window.location.hash;
    });
    wrap.appendChild(select);
    wrap.insertAdjacentHTML('beforeend', '<span class="select-chevron">' + ICON.chevron + '</span>');
    return wrap;
  }

  function renderHeader(page, lang, ui, chrome, header) {
    var inner = el('div', 'nav-inner');

    var brand = el('a', 'brand',
      '<span class="brand-mark" aria-hidden="true">F</span>' +
      '<span class="brand-name">' + escapeHtml(LEGAL_CONFIG.app) + '</span>');
    brand.href = pageUrl('index.html', lang);
    brand.title = ui.storeTitle;
    inner.appendChild(brand);

    var nav = el('nav', 'page-nav');
    nav.setAttribute('aria-label', chrome.pages);
    [['hub', 'index.html', chrome.hub],
      ['privacy', 'privacy.html', plain(ui.privacyLink, ui)],
      ['terms', 'terms.html', plain(ui.termsLink, ui)]].forEach(function (p) {
      var a = el('a', 'pill' + (p[0] === page ? ' active' : ''), escapeHtml(p[2]));
      a.href = pageUrl(p[1], lang);
      if (p[0] === page) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    inner.appendChild(nav);

    var tools = el('div', 'header-tools');
    tools.appendChild(renderLanguageSelect(lang, ui));
    tools.appendChild(renderThemeToggle(chrome));
    inner.appendChild(tools);

    header.appendChild(inner);
    if (page === 'privacy' || page === 'terms') {
      var progress = el('div', 'read-progress');
      progress.setAttribute('aria-hidden', 'true');
      var bar = el('span');
      bar.id = 'read-progress-bar';
      progress.appendChild(bar);
      header.appendChild(progress);
    }
  }

  // ---------------------------------------------------------------- pieces
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function renderCopyButton(chrome) {
    var btn = el('button', 'copy-btn', ICON.copy + '<span class="copy-label">' + escapeHtml(chrome.copy) + '</span>');
    btn.type = 'button';
    btn.setAttribute('aria-label', chrome.copy);
    btn.title = chrome.copy;
    var timer = null;
    btn.addEventListener('click', function () {
      copyText(LEGAL_CONFIG.email).then(function () {
        btn.classList.add('copied');
        btn.innerHTML = ICON.check + '<span class="copy-label" role="status">' + escapeHtml(chrome.copied) + '</span>';
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = ICON.copy + '<span class="copy-label">' + escapeHtml(chrome.copy) + '</span>';
        }, 1800);
      }, function () {
        window.location.href = 'mailto:' + LEGAL_CONFIG.email;
      });
    });
    return btn;
  }

  function emailLink() {
    var a = el('a', 'email-link', escapeHtml(LEGAL_CONFIG.email));
    a.href = 'mailto:' + LEGAL_CONFIG.email;
    return a;
  }

  function metaItem(label, valueNode, extraClass) {
    var item = el('div', 'meta-item' + (extraClass ? ' ' + extraClass : ''));
    item.appendChild(el('dt', '', escapeHtml(label)));
    var dd = el('dd');
    if (typeof valueNode === 'string') dd.innerHTML = valueNode;
    else dd.appendChild(valueNode);
    item.appendChild(dd);
    return item;
  }

  function renderMetaStrip(ui, chrome) {
    var dl = el('dl', 'meta-strip');
    dl.appendChild(metaItem(ui.effectiveLabel, escapeHtml(ui.effectiveDate)));
    dl.appendChild(metaItem(ui.controllerLabel, escapeHtml(LEGAL_CONFIG.controller)));
    dl.appendChild(metaItem(ui.addressLabel, escapeHtml(LEGAL_CONFIG.address), 'meta-address'));
    var phone = el('a', 'phone-link', escapeHtml(LEGAL_CONFIG.phone));
    phone.href = 'tel:' + LEGAL_CONFIG.phone.replace(/\s/g, '');
    dl.appendChild(metaItem(ui.phoneLabel, phone, 'meta-phone'));
    var contact = el('span', 'contact-row');
    contact.appendChild(emailLink());
    contact.appendChild(renderCopyButton(chrome));
    dl.appendChild(metaItem(ui.contactLabel, contact, 'meta-contact'));
    dl.appendChild(metaItem(chrome.govLabel, escapeHtml(chrome.govValue)));
    return dl;
  }

  function renderBlocks(blocks, ui, parent) {
    blocks.forEach(function (block) {
      if (Array.isArray(block)) {
        var ul = el('ul');
        block.forEach(function (item) { ul.appendChild(el('li', '', rich(item, ui))); });
        parent.appendChild(ul);
      } else {
        parent.appendChild(el('p', '', rich(block, ui)));
      }
    });
  }

  // ---------------------------------------------------------------- pages
  function renderDocument(doc, page, lang, ui, chrome, main) {
    var hero = el('div', 'doc-hero');
    var back = el('a', 'back-link', ICON.back + '<span>' + escapeHtml(ui.backToHub) + '</span>');
    back.href = pageUrl('index.html', lang);
    hero.appendChild(back);
    var eyebrow = el('p', 'eyebrow', (page === 'privacy' ? ICON.shield : ICON.doc) +
      '<span>' + escapeHtml(ui.storeTitle) + '</span>');
    hero.appendChild(eyebrow);
    hero.appendChild(el('h1', '', escapeHtml(plain(doc.title, ui))));
    hero.appendChild(el('p', 'lead', rich(doc.lead, ui)));
    var printBtn = el('button', 'btn btn-ghost', ICON.print + '<span>' + escapeHtml(chrome.print) + '</span>');
    printBtn.type = 'button';
    printBtn.id = 'print-btn';
    printBtn.addEventListener('click', function () { window.print(); });
    var actions = el('div', 'doc-actions');
    actions.appendChild(printBtn);
    hero.appendChild(actions);
    main.appendChild(hero);
    main.appendChild(renderMetaStrip(ui, chrome));

    var layout = el('div', 'doc-layout');

    // TOC: sticky sidebar on desktop, collapsible accordion on mobile.
    var aside = el('aside', 'toc-side');
    var details = el('details', 'toc');
    details.id = 'toc';
    var summary = el('summary', '', '<span>' + escapeHtml(ui.contents) + '</span>' +
      '<span class="toc-chevron">' + ICON.chevron + '</span>');
    details.appendChild(summary);
    var nav = el('nav');
    nav.setAttribute('aria-label', ui.contents);
    var list = el('ul');
    var ids = Object.keys(doc.sections);
    ids.forEach(function (id) {
      var li = el('li');
      var a = el('a', '', escapeHtml(plain(doc.sections[id].h, ui)));
      a.href = '#' + id;
      a.setAttribute('data-target', id);
      li.appendChild(a);
      list.appendChild(li);
    });
    nav.appendChild(list);
    details.appendChild(nav);
    aside.appendChild(details);
    layout.appendChild(aside);

    var article = el('article', 'doc-body');
    ids.forEach(function (id) {
      var section = el('section');
      section.id = id;
      section.appendChild(el('h2', '', escapeHtml(plain(doc.sections[id].h, ui))));
      renderBlocks(doc.sections[id].b, ui, section);
      article.appendChild(section);
    });
    layout.appendChild(article);
    main.appendChild(layout);

    var topBtn = el('button', 'fab', ICON.up);
    topBtn.type = 'button';
    topBtn.id = 'back-to-top';
    topBtn.setAttribute('aria-label', chrome.top);
    topBtn.title = chrome.top;
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
    document.body.appendChild(topBtn);

    wireDocument(details, list, ids, topBtn);
    document.title = plain(doc.title, ui) + ' - ' + ui.storeTitle;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function headerOffset() {
    var header = document.getElementById('site-header');
    return header ? header.getBoundingClientRect().height : 0;
  }

  function wireDocument(details, list, ids, topBtn) {
    var links = {};
    Array.prototype.forEach.call(list.querySelectorAll('a[data-target]'), function (a) {
      links[a.getAttribute('data-target')] = a;
    });
    var sections = ids.map(function (id) { return document.getElementById(id); });
    var bar = document.getElementById('read-progress-bar');
    var mq = window.matchMedia ? window.matchMedia(DESKTOP) : null;
    var active = null;

    function syncToc() { details.open = mq ? mq.matches : true; }
    syncToc();
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', syncToc);
      else if (mq.addListener) mq.addListener(syncToc);
    }
    details.querySelector('summary').addEventListener('click', function (e) {
      if (mq && mq.matches) e.preventDefault(); // always open on desktop
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a') && mq && !mq.matches) details.open = false;
    });

    function setActive(id) {
      if (id === active) return;
      if (active && links[active]) {
        links[active].classList.remove('active');
        links[active].removeAttribute('aria-current');
      }
      active = id;
      var link = id && links[id];
      if (link) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'location');
        if (mq && mq.matches) {
          var box = details.closest('.toc-side');
          var top = link.offsetTop - box.clientHeight / 2;
          if (link.offsetTop < box.scrollTop || link.offsetTop > box.scrollTop + box.clientHeight - 40) {
            box.scrollTop = Math.max(0, top);
          }
        }
      }
    }

    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.transform = 'scaleX(' + ratio + ')';
      topBtn.classList.toggle('visible', window.scrollY > 600);

      var line = headerOffset() + 32;
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= line) current = ids[i];
      }
      if (max > 0 && window.scrollY >= max - 2) current = ids[ids.length - 1];
      setActive(current);
    }
    function schedule() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  }

  function renderHub(lang, ui, chrome, main) {
    var hero = el('section', 'hub-hero');
    hero.appendChild(el('p', 'eyebrow', ICON.shield + '<span>' + escapeHtml(plain(ui.hubTitle, ui)) + '</span>'));
    hero.appendChild(el('h1', 'hub-title', escapeHtml(LEGAL_CONFIG.app)));
    hero.appendChild(el('p', 'store-badge', escapeHtml(ui.storeTitle)));
    hero.appendChild(el('p', 'lead', rich(ui.hubLead, ui)));
    main.appendChild(hero);

    var cards = el('div', 'cards');
    [['privacy.html', ui.privacyLink, ui.privacyDesc, ICON.shield],
      ['terms.html', ui.termsLink, ui.termsDesc, ICON.doc]].forEach(function (c) {
      var a = el('a', 'card');
      a.href = pageUrl(c[0], lang);
      a.appendChild(el('span', 'card-icon', c[3]));
      var body = el('span', 'card-body');
      body.appendChild(el('strong', '', escapeHtml(plain(c[1], ui))));
      body.appendChild(el('span', 'card-desc', escapeHtml(plain(c[2], ui))));
      a.appendChild(body);
      a.appendChild(el('span', 'card-arrow', ICON.arrow));
      cards.appendChild(a);
    });
    main.appendChild(cards);

    var support = el('section', 'support');
    support.appendChild(el('span', 'card-icon', ICON.mail));
    var text = el('div', 'support-text');
    text.appendChild(el('p', 'support-lead', escapeHtml(chrome.support)));
    var row = el('span', 'contact-row');
    row.appendChild(emailLink());
    row.appendChild(renderCopyButton(chrome));
    text.appendChild(row);
    support.appendChild(text);
    main.appendChild(support);

    var meta = el('dl', 'meta-strip meta-compact');
    meta.appendChild(metaItem(ui.effectiveLabel, escapeHtml(ui.effectiveDate)));
    meta.appendChild(metaItem(ui.controllerLabel, escapeHtml(LEGAL_CONFIG.controller)));
    meta.appendChild(metaItem(chrome.govLabel, escapeHtml(chrome.govValue)));
    main.appendChild(meta);

    document.title = plain(ui.hubTitle, ui) + ' - ' + ui.storeTitle;
  }

  function render(lang) {
    var data = window.FIWO_LEGAL[lang] || window.FIWO_LEGAL[FALLBACK];
    var ui = data.ui;
    var chrome = CHROME[lang] || CHROME[FALLBACK];
    var page = document.body.getAttribute('data-page') || 'hub';
    document.documentElement.lang = lang;
    syncThemeColor();

    var header = document.getElementById('site-header');
    var main = document.getElementById('content');
    var footer = document.getElementById('site-footer');
    header.innerHTML = '';
    main.innerHTML = '';
    renderHeader(page, lang, ui, chrome, header);
    var syncHeaderHeight = function () {
      document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    };
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);

    if (page === 'privacy' || page === 'terms') {
      renderDocument(data[page], page, lang, ui, chrome, main);
    } else {
      renderHub(lang, ui, chrome, main);
    }

    footer.innerHTML = '';
    if (lang !== FALLBACK) {
      footer.appendChild(el('p', 'governing', escapeHtml(ui.governingNote)));
    }
    var foot = el('p', 'footer-line',
      '&copy; 2026 ' + escapeHtml(LEGAL_CONFIG.controller) + ' &middot; ' +
      escapeHtml(LEGAL_CONFIG.app) + ' &middot; ');
    foot.appendChild(emailLink());
    footer.appendChild(foot);
    document.body.classList.add('ready');

    if (window.location.hash) {
      var target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  window.FIWO_LEGAL = window.FIWO_LEGAL || {};
  var lang = pickLanguage();
  var sources = ['locales/' + FALLBACK + '.js'];
  if (lang !== FALLBACK) sources.push('locales/' + lang + '.js');

  sources.reduce(function (chain, src) {
    return chain.then(function () { return loadScript(src); });
  }, Promise.resolve()).then(function () {
    render(window.FIWO_LEGAL[lang] ? lang : FALLBACK);
  }).catch(function () {
    if (window.FIWO_LEGAL[FALLBACK]) render(FALLBACK);
  });
})();
