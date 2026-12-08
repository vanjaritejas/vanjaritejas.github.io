/* The assistant's answering logic, with no page code: give it a question, get back what to say.
   Used by ask.html. Facts live in knowledge.js; matching lives in match.js.

   Questions it can't answer can be passed on to Tejas. Set FORM_ENDPOINT to a free Formspree form
   (https://formspree.io → New form → copy the URL) to have them emailed to him; without it,
   the visitor's own email app opens with the question filled in. */
window.TejasBrain = (function () {
  var FORM_ENDPOINT = ''; /* e.g. 'https://formspree.io/f/abcdwxyz' */
  var KB = window.TEJAS_KB, M = window.TejasMatch;
  var last = null, lastPick = {};
  /* Picks one line from a list, never the same one twice in a row. */
  function pick(list, key) {
    if (typeof list === 'string') return list;
    var i = Math.floor(Math.random() * list.length);
    if (list.length > 1 && i === lastPick[key]) i = (i + 1) % list.length;
    lastPick[key] = i; return list[i];
  }
  function isGibberish(q) {
    var t = M.norm(q).trim();
    if (!t) return true;
    return t.split(' ').every(function (w) { return w.length > 4 && !/[aeiouy]/.test(w); }) || /(.)\1{4,}/.test(t);
  }

  /* Returns { html, chips, offer } where offer is true when the visitor should be offered to pass the question on. */
  function reply(q) {
    q = String(q || '').trim();
    if (M.isMore(q)) {
      if (last && last.more) return { html: last.more, chips: last.chips || KB.starters };
      return { html: 'That’s everything I know on that. Ask about something else, or I can pass a question to Tejas.', chips: KB.starters };
    }
    var mapped = KB.chipMap[q];
    var r = mapped ? { topics: [M.byId(mapped)] } : M.find(q);
    if (r.topics) {
      var tp = r.topics[0]; last = tp;
      if (tp.answer == null) return { html: 'Tejas hasn’t told me about that yet, so I won’t guess. Want me to pass your question to him? He usually replies by email.', chips: ['Is he open to co-ops?', 'Contact'], offer: true };
      var html = pick(tp.answer, tp.id);
      if (r.topics[1] && r.topics[1].answer) html += '<br><br>' + pick(r.topics[1].answer, r.topics[1].id);
      return { html: html, chips: tp.more ? ['Tell me more'].concat(tp.chips || []) : (tp.chips || KB.starters) };
    }
    if (r.small) return { html: pick(r.small.answer, r.small.keys[0]), chips: KB.starters };
    if (!M.norm(q).trim()) return { html: 'Nice emoji. I only read words though, so tell me what you’d like to know about Tejas.', chips: KB.starters };
    if (isGibberish(q)) return { html: pick(KB.gibberish, 'gib'), chips: KB.starters };
    if (!M.aboutHim(q)) return { html: pick(KB.offTopic, 'off'), chips: KB.starters };
    return { html: 'I’m not sure about that one. Want me to pass your question to Tejas? He usually replies by email.', chips: KB.starters, offer: true };
  }

  /* Sends { name, email, question }. Resolves 'sent' (emailed via Formspree) or 'mailto' (visitor's email app opened). */
  function pass(data) {
    if (FORM_ENDPOINT) {
      return fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('send failed'); return 'sent'; });
    }
    var body = 'Hi Tejas,\n\n' + data.question + '\n\n' + data.name + '\n' + data.email;
    location.href = 'mailto:' + KB.facts.email + '?subject=' + encodeURIComponent('Question from your website') + '&body=' + encodeURIComponent(body);
    return Promise.resolve('mailto');
  }

  function reset() { last = null; lastPick = {}; }
  return { reply: reply, pass: pass, reset: reset, starters: KB.starters, facts: KB.facts };
})();
