/* Matching engine shared by the website chat and the reply drafter.
   Scores each topic by the words and phrases it lists; phrases count more than single words. */
window.TejasMatch = (function () {
  var KB = window.TEJAS_KB;
  function norm(s) {
    return ' ' + String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\-+ ]+/g, ' ').replace(/'/g, '').replace(/\s+/g, ' ').trim() + ' ';
  }
  function words(t) {
    var set = {}; t.trim().split(' ').forEach(function (w) { if (!w) return; set[w] = 1; if (w.length > 4 && /s$/.test(w)) set[w.slice(0, -1)] = 1; if (w.length > 5 && /ing$/.test(w)) set[w.slice(0, -3)] = 1; });
    return set;
  }
  function score(item, t, ws) {
    var s = 0;
    item.keys.forEach(function (k) {
      var w = 1.5; if (k.charAt(0) === '~') { k = k.slice(1); w = .75; } /* "~" marks a generic word that should lose ties */
      if (/[ \-]/.test(k)) { var ph = norm(k).trim(); if (t.indexOf(' ' + ph + ' ') > -1 || t.indexOf(' ' + ph + 's ') > -1) s += 3; } /* phrases also match their plural: co-op / co-ops */
      else if (ws[k] || (k.length > 3 && ws[k + 's'])) s += w;
    });
    return s;
  }
  /* Returns the best topics (up to 2), a small-talk reply, or nothing. */
  function find(text) {
    var t = norm(text), ws = words(t);
    var ranked = KB.topics.map(function (tp) { return { tp: tp, s: score(tp, t, ws) }; }).filter(function (r) { return r.s >= .75; })
      .sort(function (a, b) { return b.s - a.s; });
    if (ranked.length) {
      var out = [ranked[0].tp];
      if (ranked[1] && ranked[1].s >= 3 && ranked[1].tp.id !== 'about') out.push(ranked[1].tp);
      return { topics: out };
    }
    var best = null, bs = 0;
    KB.smalltalk.forEach(function (st) { var s = score(st, t, ws); if (s > bs) { bs = s; best = st; } });
    if (best && bs >= 1) return { small: best };
    return {};
  }
  function byId(id) { for (var i = 0; i < KB.topics.length; i++) if (KB.topics[i].id === id) return KB.topics[i]; return null; }
  function isMore(text) { return /^\s*(more|tell me more|go on|elaborate|details|more details|and\??|continue|explain more|what else)\s*[.!?]*\s*$/i.test(text); }
  /* Is the question about Tejas at all (he, his, Tejas, you)? Off-topic questions get a gentle redirect instead of the pass-it-on form. */
  function aboutHim(text) { return /\b(he|him|his|tejas|vanjari|you|your|u)\b/i.test(text); }
  return { find: find, byId: byId, isMore: isMore, norm: norm, aboutHim: aboutHim };
})();
