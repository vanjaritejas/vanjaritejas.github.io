/* "Ask about Tejas" chat: answers from agent/knowledge.js, no AI and no server.
   Questions it can't answer can be passed on to Tejas. Set FORM_ENDPOINT to a free Formspree form
   (https://formspree.io → New form → copy the URL) to have them emailed to him; without it,
   the visitor's own email app opens with the question filled in. */
(function () {
  var FORM_ENDPOINT = ''; /* e.g. 'https://formspree.io/f/abcdwxyz' */
  var KB = window.TEJAS_KB, M = window.TejasMatch; if (!KB || !M) return;

  var root = document.createElement('div'); root.className = 'tchat'; root.id = 'tchat';
  root.innerHTML =
    '<button class="tc-fab" id="tcFab" type="button" aria-expanded="false" aria-controls="tcPanel"><img src="images/tejas.jpg" alt="" width="40" height="40"><span class="tc-fab-t"><b>Ask about Tejas</b><small>Projects, co-ops, contact</small></span><span class="tc-dot" aria-hidden="true"></span></button>' +
    '<section class="tc-panel" id="tcPanel" role="dialog" aria-label="Ask about Tejas" hidden>' +
      '<header class="tc-head"><img src="images/tejas.jpg" alt="" width="36" height="36"><div><b>Tejas’s assistant</b><small>Answers from what Tejas has shared</small></div><button class="tc-x" id="tcClose" type="button" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></header>' +
      '<div class="tc-log" id="tcLog" role="log" aria-live="polite"></div>' +
      '<div class="tc-chips" id="tcChips"></div>' +
      '<form class="tc-in" id="tcForm" autocomplete="off"><input id="tcInput" type="text" placeholder="Ask anything about Tejas…" aria-label="Your question" maxlength="300"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>' +
    '</section>';
  var music = document.getElementById('music');
  if (music && music.parentNode) music.parentNode.insertBefore(root, music.nextSibling); else document.body.appendChild(root);

  var $ = function (id) { return document.getElementById(id); };
  var fab = $('tcFab'), panel = $('tcPanel'), log = $('tcLog'), chipsEl = $('tcChips'), form = $('tcForm'), input = $('tcInput');
  var last = null, started = false, pendingQ = '';

  function add(html, who) {
    var d = document.createElement('div'); d.className = 'tc-msg ' + (who === 'me' ? 'tc-me' : 'tc-bot');
    if (who === 'me') d.textContent = html; else d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function chips(list) {
    chipsEl.innerHTML = '';
    (list || []).forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', function () { ask(c); }); chipsEl.appendChild(b); });
  }
  function typing(then) {
    var d = add('<span class="tc-typing"><i></i><i></i><i></i></span>', 'bot');
    setTimeout(function () { d.remove(); then(); }, 350 + Math.random() * 350);
  }
  function offerPass(q, lead) {
    pendingQ = q;
    var d = add(lead + ' Want me to pass your question to Tejas? He usually replies by email.', 'bot');
    var f = document.createElement('form'); f.className = 'tc-pass';
    f.innerHTML = '<input name="name" placeholder="Your name" required maxlength="80"><input name="email" type="email" placeholder="Your email" required maxlength="120"><textarea name="q" rows="2" maxlength="600" required></textarea><button type="submit">Send to Tejas</button>';
    f.q.value = q;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = { name: f.name.value.trim(), email: f.email.value.trim(), question: f.q.value.trim(), page: location.href };
      f.querySelector('button').disabled = true;
      if (FORM_ENDPOINT) {
        fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw 0; f.remove(); add('Sent! Tejas will get back to you at <b>' + escapeHtml(data.email) + '</b>.', 'bot'); })
          .catch(function () { f.querySelector('button').disabled = false; add('That didn’t go through. You can email him directly at <a href="mailto:' + KB.facts.email + '">' + KB.facts.email + '</a>.', 'bot'); });
      } else {
        var body = 'Hi Tejas,\n\n' + data.question + '\n\n' + data.name + '\n' + data.email;
        location.href = 'mailto:' + KB.facts.email + '?subject=' + encodeURIComponent('Question from your website') + '&body=' + encodeURIComponent(body);
        f.remove(); add('Your email app should open with the question filled in. Just press send.', 'bot');
      }
    });
    d.appendChild(f);
    log.scrollTop = log.scrollHeight;
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function answerTopic(tp, q) {
    last = tp;
    if (tp.answer == null) { offerPass(q || '', 'Tejas hasn’t told me about that yet, so I won’t guess.'); chips(['Is he open to co-ops?', 'Contact']); return; }
    add(tp.answer, 'bot');
    chips(tp.more ? ['Tell me more'].concat(tp.chips || []) : (tp.chips || KB.starters));
  }
  function respond(q) {
    if (M.isMore(q) || /^tell me more$/i.test(q)) {
      if (last && last.more) { add(last.more, 'bot'); chips(last.chips || KB.starters); }
      else { add('That’s everything I know on that. Ask about something else, or I can pass a question to Tejas.', 'bot'); chips(KB.starters); }
      return;
    }
    var mapped = KB.chipMap[q]; if (mapped) { answerTopic(M.byId(mapped), q); return; }
    var r = M.find(q);
    if (r.topics) {
      answerTopic(r.topics[0], q);
      if (r.topics[1] && r.topics[1].answer) add(r.topics[1].answer, 'bot');
      return;
    }
    if (r.small) { add(r.small.answer, 'bot'); chips(KB.starters); return; }
    if (!M.aboutHim(q)) { add('I only know about Tejas, so that one’s outside my lane. Try asking about his projects, skills, co-op availability or running.', 'bot'); chips(KB.starters); return; }
    offerPass(q, 'I’m not sure about that one.');
    chips(KB.starters);
  }
  function ask(q) {
    q = String(q || '').trim(); if (!q) return;
    add(q, 'me'); chips([]);
    typing(function () { respond(q); });
  }
  function open() {
    panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); root.classList.add('open');
    if (!started) { started = true; add('Hi! I’m Tejas’s assistant. I can tell you about his projects, research, education, co-op availability, or what he does for fun. What would you like to know?', 'bot'); chips(KB.starters); }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); root.classList.remove('open'); fab.focus(); }
  fab.addEventListener('click', function () { panel.hidden ? open() : close(); });
  $('tcClose').addEventListener('click', close);
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value; input.value = ''; ask(q); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });
})();
