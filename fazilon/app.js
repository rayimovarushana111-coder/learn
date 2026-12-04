(function () {
  'use strict';
  var cfg = window.FAZILON || {};
  var dict = window.I18N || {};
  var LANGS = ['uz', 'cyr', 'ru'];
  var lang = 'uz';

  /* ---------------- Til ---------------- */
  function t(key) {
    if (lang === 'ru')
      return dict.ru[key] != null ? dict.ru[key] : dict.uz[key] || '';
    if (lang === 'cyr') {
      if (dict.cyr && dict.cyr[key] != null) return dict.cyr[key];
      return window.uzLatToCyr(dict.uz[key] || '');
    }
    return dict.uz[key] || '';
  }
  // config.js dagi {uz, ru} obyektlar uchun
  function pick(obj) {
    if (!obj) return '';
    if (lang === 'ru') return obj.ru || obj.uz || '';
    if (lang === 'cyr') return obj.cyr || window.uzLatToCyr(obj.uz || '');
    return obj.uz || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[c];
    });
  }

  function applyLang(next) {
    lang = LANGS.indexOf(next) >= 0 ? next : 'uz';
    document.documentElement.lang =
      lang === 'ru' ? 'ru' : lang === 'cyr' ? 'uz-Cyrl' : 'uz';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang);
    });
    try {
      localStorage.setItem('fazilon-lang', lang);
    } catch {
      /* ignore */
    }
    renderProducts();
    renderGallery();
    renderTestimonials();
    heroCaption();
    var addr = document.getElementById('addr');
    if (addr) addr.textContent = pick(cfg.contacts && cfg.contacts.address);
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) >= 0) return q;
    try {
      var s = localStorage.getItem('fazilon-lang');
      if (s) return s;
    } catch {
      /* ignore */
    }
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('ru') === 0 ? 'ru' : 'uz';
  }

  /* ---------------- Ikonkalar ---------------- */
  var ICONS = {
    tshirt:
      '<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c0 2-1.8 3-4 3S8 5 8 3Z"/>',
    hoodie:
      '<path d="M8 4c0-1 2-2 4-2s4 1 4 2l5 3-2 5-2-1v10H7V11l-2 1-2-5 5-3Z"/><path d="M9 4c0 2 1.3 4 3 4s3-2 3-4M10 15h4"/>',
    cap: '<path d="M3 15c0-5 4-9 9-9s9 4 9 9H3Z"/><path d="M3 15h-1v2h13M12 6V4"/>',
    mug: '<path d="M4 6h12v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6Z"/><path d="M16 9h2a2 2 0 0 1 0 6h-2"/>',
    bottle:
      '<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3V2Z"/><path d="M8 12h8"/>',
    notebook:
      '<path d="M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6V2Z"/><path d="M3 6h3M3 10h3M3 14h3M3 18h3M10 7h5"/>',
    pen: '<path d="M17 3l4 4L8 20l-5 1 1-5L17 3Z"/><path d="M15 5l4 4"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    battery:
      '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M13 7l-3 5h4l-3 5"/>',
    usb: '<rect x="7" y="9" width="10" height="13" rx="2"/><path d="M9 9V3h6v6M11 5v1M13 5v1"/>',
    key: '<circle cx="8" cy="15" r="5"/><path d="M11.5 11.5 20 3M17 6l3 3M15 8l2 2"/>',
    bag: '<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    backpack:
      '<path d="M6 8a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v13H6V8Z"/><path d="M9 4V2h6v2M6 13h12M10 13v3h4v-3"/>',
    umbrella:
      '<path d="M2 12a10 10 0 0 1 20 0H2Z"/><path d="M12 12v7a2 2 0 0 1-4 0"/>',
    gift: '<path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9S10.5 4 8 4a2.5 2.5 0 0 0 0 5M12 9s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  };
  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      (ICONS[name] || ICONS.gift) +
      '</svg>'
    );
  }

  /* ---------------- Katalog ---------------- */
  var filter = 'all';
  function renderProducts() {
    var box = document.getElementById('products');
    if (!box) return;
    box.innerHTML = (cfg.products || [])
      .map(function (p, i) {
        var name = pick(p);
        var media = p.img
          ? '<img src="' +
            esc(p.img) +
            '" alt="' +
            esc(name) +
            '" loading="lazy">'
          : '<div class="product__ph">' + icon(p.icon) + '</div>';
        var hidden = filter !== 'all' && p.cat !== filter ? ' hidden' : '';
        return (
          '<article class="product"' +
          hidden +
          '>' +
          '<div class="product__media">' +
          media +
          '</div>' +
          '<div class="product__body"><h3>' +
          esc(name) +
          '</h3>' +
          '<button type="button" class="product__btn" data-product="' +
          i +
          '">' +
          esc(t('cta.price')) +
          ' →</button></div>' +
          '</article>'
        );
      })
      .join('');
  }

  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-filter]');
    if (f) {
      filter = f.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(function (b) {
        b.classList.toggle('is-active', b === f);
      });
      renderProducts();
      return;
    }
    var pb = e.target.closest('[data-product]');
    if (pb) {
      var p = cfg.products[+pb.getAttribute('data-product')];
      var name = pick(p);
      var input = document.getElementById('f-product');
      if (input) input.value = name;
      if (window.track)
        window.track('ViewContent', {
          content_name: p.uz,
          content_category: p.cat,
        });
      document.getElementById('lead').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () {
        var n = document.getElementById('f-name');
        if (n) n.focus({ preventScroll: true });
      }, 500);
      return;
    }
    var lb = e.target.closest('[data-lang]');
    if (lb) {
      applyLang(lb.getAttribute('data-lang'));
      return;
    }

    var tr = e.target.closest('[data-track]');
    if (tr && window.track) {
      var ch = tr.hasAttribute('data-phone')
        ? 'phone'
        : tr.hasAttribute('data-telegram-dm')
          ? 'telegram_dm'
          : tr.hasAttribute('data-telegram')
            ? 'telegram'
            : tr.hasAttribute('data-instagram')
              ? 'instagram'
              : 'other';
      window.track(tr.getAttribute('data-track'), { channel: ch });
    }
  });

  /* ---------------- Portfolio ---------------- */
  function renderGallery() {
    var box = document.getElementById('gallery');
    if (!box) return;
    var items = cfg.gallery || [];
    if (!items.length) {
      box.className = 'gallery gallery--empty';
      box.innerHTML =
        '<div class="empty"><p>' +
        esc(t('portfolio.empty')) +
        '</p>' +
        '<div class="empty__links">' +
        '<a class="btn btn--primary" data-track="Contact" data-instagram target="_blank" rel="noopener" href="' +
        esc(cfg.contacts.instagram) +
        '">Instagram</a>' +
        '<a class="btn btn--ghost" data-track="Contact" data-telegram target="_blank" rel="noopener" href="' +
        esc(cfg.contacts.telegram) +
        '">Telegram</a>' +
        '</div></div>';
      return;
    }
    box.className = 'gallery';
    box.innerHTML = items
      .map(function (g) {
        var cap = pick(g);
        var media =
          g.type === 'video'
            ? '<video src="' +
              esc(g.src) +
              '"' +
              (g.poster ? ' poster="' + esc(g.poster) + '"' : '') +
              ' controls playsinline preload="none"></video>'
            : '<img src="' +
              esc(g.src) +
              '" alt="' +
              esc(cap) +
              '" loading="lazy">';
        return (
          '<figure class="gallery__item' +
          (g.type === 'video' ? ' is-video' : '') +
          '">' +
          media +
          (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') +
          '</figure>'
        );
      })
      .join('');
  }

  /* ---------------- Fikrlar va hamkorlar ---------------- */
  function renderTestimonials() {
    var box = document.getElementById('testimonials');
    if (box) {
      var items = cfg.testimonials || [];
      if (!items.length) {
        box.innerHTML =
          '<div class="empty"><p>' + esc(t('reviews.empty')) + '</p></div>';
      } else {
        box.innerHTML = items
          .map(function (r) {
            var initials = (r.name || '?')
              .split(/\s+/)
              .map(function (w) {
                return w[0];
              })
              .slice(0, 2)
              .join('');
            var avatar = r.photo
              ? '<img src="' + esc(r.photo) + '" alt="">'
              : '<span>' + esc(initials) + '</span>';
            var video = r.video
              ? '<video src="' +
                esc(r.video) +
                '"' +
                (r.poster ? ' poster="' + esc(r.poster) + '"' : '') +
                ' controls playsinline preload="none"></video>'
              : '';
            var text = pick(r);
            return (
              '<article class="review">' +
              video +
              (text ? '<blockquote>' + esc(text) + '</blockquote>' : '') +
              '<footer><div class="review__avatar">' +
              avatar +
              '</div><div><b>' +
              esc(r.name || '') +
              '</b><small>' +
              esc(r.company || '') +
              '</small></div></footer>' +
              '</article>'
            );
          })
          .join('');
      }
    }
    var parts = cfg.partners || [];
    var wrap = document.getElementById('partnersWrap');
    if (wrap && parts.length) {
      wrap.hidden = false;
      document.getElementById('partners').innerHTML = parts
        .map(function (p) {
          return p.logo
            ? '<img src="' +
                esc(p.logo) +
                '" alt="' +
                esc(p.name) +
                '" loading="lazy">'
            : '<span>' + esc(p.name) + '</span>';
        })
        .join('');
    }
  }

  /* ---------------- Forma ---------------- */
  var form = document.getElementById('leadForm');
  var msg = document.getElementById('formMsg');
  var ok = document.getElementById('formOk');
  var phoneInput = document.getElementById('f-phone');

  // +998 XX XXX XX XX formatlash
  phoneInput.addEventListener('focus', function () {
    if (!phoneInput.value) phoneInput.value = '+998 ';
  });
  phoneInput.addEventListener('input', function () {
    var d = phoneInput.value.replace(/\D/g, '');
    if (d.indexOf('998') !== 0) d = '998' + d;
    d = d.slice(0, 12);
    var p = [
      d.slice(0, 3),
      d.slice(3, 5),
      d.slice(5, 8),
      d.slice(8, 10),
      d.slice(10, 12),
    ].filter(Boolean);
    phoneInput.value = '+' + p.join(' ');
  });

  function showMsg(text) {
    msg.textContent = text;
    msg.hidden = !text;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = Object.fromEntries(new FormData(form).entries());
    var digits = (data.phone || '').replace(/\D/g, '');
    if (!data.name || data.name.trim().length < 2 || digits.length < 9) {
      showMsg(t('lead.invalid'));
      return;
    }
    showMsg('');
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = t('lead.sending');

    data.lang = lang;
    data.page = location.href;
    var utm = new URLSearchParams(location.search);
    [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'fbclid',
    ].forEach(function (k) {
      if (utm.get(k)) data[k] = utm.get(k);
    });

    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function () {
        if (window.track)
          window.track('Lead', { content_name: data.product || '' });
        form.reset();
        form.hidden = true;
        ok.hidden = false;
      })
      .catch(function () {
        showMsg(t('lead.err'));
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = t('lead.submit');
      });
  });
  document.getElementById('formAgain').addEventListener('click', function () {
    ok.hidden = true;
    form.hidden = false;
  });

  /* ---------------- Xarita va kontaktlar ---------------- */
  var c = cfg.contacts || {};
  var q = encodeURIComponent(c.mapQuery || 'Tashkent');
  var map = document.getElementById('map');
  if (map) {
    map.innerHTML =
      '<iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
      q +
      '&z=15&output=embed"></iframe>';
  }
  var route = document.getElementById('routeLink');
  if (route)
    route.href = 'https://www.google.com/maps/dir/?api=1&destination=' + q;
  if (c.phone)
    document.querySelectorAll('[data-phone]').forEach(function (a) {
      a.href = 'tel:' + c.phone;
    });
  if (c.phoneDisplay)
    document
      .querySelectorAll('.header__phone, [data-phone-text]')
      .forEach(function (a) {
        a.textContent = c.phoneDisplay;
      });
  if (c.telegram)
    document.querySelectorAll('a[data-telegram]').forEach(function (a) {
      a.href = c.telegram;
    });
  // "Telegramda yozish" tugmalari — admin lichkasi (bo'lmasa kanal)
  var dm = c.telegramAdmin || c.telegram;
  if (dm)
    document.querySelectorAll('a[data-telegram-dm]').forEach(function (a) {
      a.href = dm;
    });
  if (c.instagram)
    document.querySelectorAll('a[data-instagram]').forEach(function (a) {
      a.href = c.instagram;
    });

  /* ---------------- Menyu ---------------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      document.body.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', false);
    }
  });
  var header = document.querySelector('.header');
  window.addEventListener(
    'scroll',
    function () {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    },
    { passive: true }
  );

  /* ---------------- Hero: ishlarimiz aylanib turadi ---------------- */
  var hero = { list: [], i: 0 };
  function heroCaption() {
    var cap = document.getElementById('heroCaption');
    var p = hero.list[hero.i];
    if (cap && p) cap.textContent = pick(p);
  }
  function initHeroSlider() {
    var box = document.getElementById('heroSlides');
    if (!box) return;
    hero.list =
      cfg.heroSlides && cfg.heroSlides.length
        ? cfg.heroSlides
        : (cfg.products || []).filter(function (p) {
            return p.img;
          });
    var start = hero.list.findIndex(function (p) {
      return box.querySelector('img').getAttribute('src') === p.img;
    });
    hero.i = start < 0 ? 0 : start;
    heroCaption();
    if (hero.list.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var imgs = box.querySelectorAll('img');
    var cur = 0;
    var preload = function (k) {
      var im = new Image();
      im.src = hero.list[k % hero.list.length].img;
    };
    preload(hero.i + 1);
    setInterval(function () {
      if (document.hidden) return;
      hero.i = (hero.i + 1) % hero.list.length;
      var next = imgs[1 - cur];
      next.onload = function () {
        next.onload = null;
        imgs[cur].classList.remove('is-on');
        next.classList.add('is-on');
        cur = 1 - cur;
        heroCaption();
        preload(hero.i + 1);
      };
      var src = hero.list[hero.i].img;
      if (next.getAttribute('src') === src && next.complete) next.onload();
      else next.src = src;
    }, 3500);
  }

  /* ---------------- Instagram reels ---------------- */
  function renderInstagram() {
    var ids = cfg.instagramReels || [];
    var wrap = document.getElementById('igWrap');
    if (!wrap || !ids.length) return;
    wrap.hidden = false;
    document.getElementById('igGrid').innerHTML = ids
      .map(function (id) {
        var url = 'https://www.instagram.com/reel/' + esc(id) + '/';
        return (
          '<div class="ig__item"><blockquote class="instagram-media" data-instgrm-permalink="' +
          url +
          '?utm_source=ig_embed" data-instgrm-version="14"><a href="' +
          url +
          '" target="_blank" rel="noopener">' +
          esc(t('portfolio.igOpen')) +
          '</a></blockquote></div>'
        );
      })
      .join('');
    // embed.js faqat bo'limga yaqinlashganda yuklanadi — sayt tez ochiladi
    var load = function () {
      if (window.instgrm) return window.instgrm.Embeds.process();
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            io.disconnect();
            load();
          }
        },
        { rootMargin: '600px' }
      );
      io.observe(wrap);
    } else {
      load();
    }
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  initHeroSlider();
  applyLang(initialLang());
  renderInstagram();
})();
