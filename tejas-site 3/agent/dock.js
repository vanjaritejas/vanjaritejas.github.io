/* Small chat window on the homepage. It shows ask.html (embedded) so it looks exactly like the full page.
   Drag the top-left corner to resize, press expand for full screen, close to hide. The size is remembered.
   Without JavaScript the "Ask my AI" button is a plain link to ask.html. */
(function () {
  var fab = document.querySelector('.tc-fab'); if (!fab) return;
  var MIN_W = 320, MIN_H = 440, KEY = 'askWinSize';
  var win = document.createElement('div'); win.className = 'tc-win'; win.hidden = true;
  win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', 'Tejas’s assistant');
  win.innerHTML =
    '<div class="tc-grip" title="Drag to resize" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M1 7 7 1M1 11 11 1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></div>' +
    '<div class="tc-ctl">' +
      '<button type="button" class="tc-max" aria-label="Expand to full screen" title="Expand"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="o" d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path class="i" d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<button type="button" class="tc-close" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
    '</div>';
  fab.parentNode.appendChild(win);
  var frame = null, maxBtn = win.querySelector('.tc-max');

  function clamp(w, h) {
    return [Math.max(MIN_W, Math.min(w, innerWidth - 32)), Math.max(MIN_H, Math.min(h, innerHeight - 32))];
  }
  function setSize(w, h) { var c = clamp(w, h); win.style.width = c[0] + 'px'; win.style.height = c[1] + 'px'; }
  function saved() { try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.w && v.h) return v; } catch (e) {} return null; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ w: win.offsetWidth, h: win.offsetHeight })); } catch (e) {} }

  function open() {
    if (!frame) {
      frame = document.createElement('iframe'); frame.title = 'Tejas’s assistant'; frame.src = 'ask.html?embed=1';
      win.appendChild(frame);
    }
    var s = saved(); setSize(s ? s.w : 400, s ? s.h : 620);
    win.hidden = false; fab.parentNode.classList.add('open');
    setTimeout(function () { try { frame.contentWindow.document.getElementById('q').focus(); } catch (e) {} }, 300);
  }
  function close() { win.hidden = true; win.classList.remove('max'); maxBtn.setAttribute('aria-label', 'Expand to full screen'); fab.parentNode.classList.remove('open'); fab.focus(); }

  fab.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); win.hidden ? open() : close(); });
  win.querySelector('.tc-close').addEventListener('click', close);
  maxBtn.addEventListener('click', function () {
    var on = win.classList.toggle('max');
    maxBtn.setAttribute('aria-label', on ? 'Shrink to small window' : 'Expand to full screen'); maxBtn.title = on ? 'Shrink' : 'Expand';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !win.hidden) close(); });

  /* resize from the top-left corner (the window is anchored bottom-right) */
  var grip = win.querySelector('.tc-grip'), drag = null;
  grip.addEventListener('pointerdown', function (e) {
    if (win.classList.contains('max')) return;
    drag = { x: e.clientX, y: e.clientY, w: win.offsetWidth, h: win.offsetHeight };
    grip.setPointerCapture(e.pointerId); win.classList.add('sizing'); e.preventDefault();
  });
  grip.addEventListener('pointermove', function (e) { if (drag) setSize(drag.w + (drag.x - e.clientX), drag.h + (drag.y - e.clientY)); });
  function end() { if (!drag) return; drag = null; win.classList.remove('sizing'); save(); }
  grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
  grip.addEventListener('dblclick', function () { setSize(400, 620); save(); });
  addEventListener('resize', function () { if (!win.hidden && !win.classList.contains('max')) setSize(win.offsetWidth, win.offsetHeight); });

  /* Keep the button out of the way of the hero video's own controls: it appears once those scroll off screen. */
  var tools = document.querySelector('.hero-tools');
  if (tools && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
    fab.parentNode.classList.toggle('tucked', es[0].isIntersecting && win.hidden);
  }).observe(tools);
})();
