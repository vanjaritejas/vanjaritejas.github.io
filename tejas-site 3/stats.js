/* Visits and clicks, counted with GoatCounter (free, no cookies, no consent banner needed).
   Off until CODE is set: sign up at https://www.goatcounter.com, pick a site code
   (for example "tejasvanjari" for https://tejasvanjari.goatcounter.com) and put it below.
   Only clicks are counted, with a readable name; nothing a visitor types is ever sent. */
(function () {
  var CODE = ''; /* e.g. 'tejasvanjari' */
  var host = location.hostname;
  if (!CODE || host === 'localhost' || host === '127.0.0.1' || host === '') return;

  function clean(t) { return String(t || '').replace(/\s+/g, ' ').trim().slice(0, 80); }
  function projectOf(el) {
    var card = el.closest('.pcard, .ptile');
    var h = card && card.querySelector('h3');
    return h ? clean(h.textContent) : '';
  }

  /* A short, readable name for each click, or '' to skip it. */
  function nameFor(el) {
    var href = el.getAttribute('href') || '';
    var text = clean(el.getAttribute('aria-label') || el.textContent);
    if (el.matches('summary')) { var p = projectOf(el); return p ? p + ' – notes' : ''; }
    if (/Resume\.pdf/i.test(href)) return el.hasAttribute('download') ? 'Resume – download' : 'Resume – open';
    if (el.matches('.orb')) return 'Video: ' + clean(el.getAttribute('aria-label'));
    if (el.matches('.tc-fab')) return 'Ask my AI – open';
    if (el.id === 'copyEmail') return 'Copy email';
    if (el.id === 'herringBtn') return 'Research video – play/pause';
    if (el.id === 'mHeaderBtn') return 'Music';
    if (el.hasAttribute('data-open-modal')) return 'Contact – open';
    if (/^mailto:/.test(href)) return 'Email link';
    if (el.closest('.pcard, .ptile')) {
      var proj = projectOf(el);
      if (el.matches('.go')) return proj + ' – open';
      return proj + ' – ' + text;
    }
    if (/sub_confirmation/.test(href)) return 'YouTube – subscribe';
    if (/youtube\.com/.test(href)) return 'YouTube – ' + (/\/videos/.test(href) ? 'all videos' : 'channel');
    if (/linkedin\.com/.test(href)) return 'LinkedIn';
    if (/github\.com\/vanjaritejas\/?$/.test(href)) return 'GitHub profile';
    if (el.hasAttribute('data-scroll')) return 'Menu: ' + el.getAttribute('data-scroll');
    if (el.matches('[data-q]')) return 'Ask my AI – card: ' + clean(el.getAttribute('data-q'));
    if (el.closest('.chips')) return 'Ask my AI – chip: ' + text;
    if (/^https?:/.test(href)) { try { return 'Link: ' + new URL(href).hostname + ' – ' + text; } catch (e) { return ''; } }
    return '';
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('a, button, summary');
    if (!el) return;
    var n = nameFor(el);
    if (!n || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: 'click: ' + n, title: n, event: true });
  }, true);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
