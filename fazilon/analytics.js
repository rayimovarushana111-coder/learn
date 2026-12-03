/* Meta Pixel, Google Analytics 4 va Yandex Metrika — IDlar config.js da. */
(function () {
  var cfg = window.FAZILON || {};

  // Meta Pixel (rasmiy snippet)
  /* eslint-disable @typescript-eslint/no-unused-expressions */
  if (cfg.metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      'script',
      'https://connect.facebook.net/en_US/fbevents.js'
    );
    window.fbq('init', cfg.metaPixelId);
    window.fbq('track', 'PageView');
  }

  /* eslint-enable @typescript-eslint/no-unused-expressions */

  // Google Analytics 4
  if (cfg.ga4Id) {
    var g = document.createElement('script');
    g.async = true;
    g.src =
      'https://www.googletagmanager.com/gtag/js?id=' +
      encodeURIComponent(cfg.ga4Id);
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4Id);
  }

  // Yandex Metrika
  if (cfg.yandexMetrikaId) {
    (function (m, e, t, r, i, k, a) {
      m[i] =
        m[i] ||
        function () {
          (m[i].a = m[i].a || []).push(arguments);
        };
      m[i].l = 1 * new Date();
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(cfg.yandexMetrikaId, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
    });
  }

  /* Hodisalarni barcha tizimlarga yuborish:
     track('Lead'), track('Contact', {channel:'telegram'}), track('ViewContent', {content_name:'Krujka'}) */
  window.track = function (event, params) {
    params = params || {};
    try {
      if (window.fbq) window.fbq('track', event, params);
    } catch {
      /* ignore */
    }
    try {
      if (window.gtag) {
        var map = {
          Lead: 'generate_lead',
          Contact: 'contact',
          ViewContent: 'view_item',
        };
        window.gtag('event', map[event] || event, params);
      }
    } catch {
      /* ignore */
    }
    try {
      if (window.ym && cfg.yandexMetrikaId)
        window.ym(cfg.yandexMetrikaId, 'reachGoal', event, params);
    } catch {
      /* ignore */
    }
  };
})();
