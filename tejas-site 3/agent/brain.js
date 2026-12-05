/* The assistant's answering logic, with no page code: give it a question, get back what to say.
   Used by ask.html. Facts live in knowledge.js; matching lives in match.js.

   Questions it can't answer can be passed on to Tejas. Set FORM_ENDPOINT to a free Formspree form
   (https://formspree.io → New form → copy the URL) to have them emailed to him; without it,
   the visitor's own email app opens with the question filled in. */
window.TejasBrain = (function () {
  var FORM_ENDPOINT = ''; /* e.g. 'https://formspree.io/f/abcdwxyz' */
  var KB = window.TEJAS_KB, M = window.TejasMatch;
  var last = null;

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
      var html = tp.answer;
      if (r.topics[1] && r.topics[1].answer) html += '<br><br>' + r.topics[1].answer;
      return { html: html, chips: tp.more ? ['Tell me more'].concat(tp.chips || []) : (tp.chips || KB.starters) };
    }
    if (r.small) return { html: r.small.answer, chips: KB.starters };
    if (!M.aboutHim(q)) return { html: 'I only know about Tejas, so that one’s outside my lane. Try asking about his projects, skills, co-op availability or running.', chips: KB.starters };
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

  function reset() { last = null; }
  return { reply: reply, pass: pass, reset: reset, starters: KB.starters, facts: KB.facts };
})();
