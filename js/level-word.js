/* Level test and Word of the Day (prepared 03.12.2026).
   Nothing is stored or sent anywhere: answers live only in this page until it is closed. */
(function () {
  'use strict';
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };

  /* ---------- Word of the Day ---------- */
  var WORDS = [
    { w: 'cosy', ipa: '/ˈkəʊzi/', pos: 'adjective', m: 'warm, comfortable and relaxing', ex: 'We found a cosy little café near the station.' },
    { w: 'reckon', ipa: '/ˈrekən/', pos: 'verb, informal', m: 'to think or believe', ex: 'I reckon it’ll rain later.' },
    { w: 'hassle', ipa: '/ˈhæsl/', pos: 'noun', m: 'something annoying that takes time or effort', ex: 'Parking in town is such a hassle.' },
    { w: 'fancy', ipa: '/ˈfænsi/', pos: 'verb', m: 'to want to have or do something', ex: 'Do you fancy a coffee?' },
    { w: 'sort out', ipa: '/ˌsɔːt ˈaʊt/', pos: 'phrasal verb', m: 'to deal with a problem or put things in order', ex: 'Don’t worry, I’ll sort it out.' },
    { w: 'straightforward', ipa: '/ˌstreɪtˈfɔːwəd/', pos: 'adjective', m: 'simple and easy to understand', ex: 'The instructions were quite straightforward.' },
    { w: 'handy', ipa: '/ˈhændi/', pos: 'adjective', m: 'useful and convenient', ex: 'This app is really handy for learning new words.' },
    { w: 'look forward to', ipa: '/lʊk ˈfɔːwəd tə/', pos: 'phrasal verb', m: 'to feel happy about something that is going to happen', ex: 'I’m looking forward to the weekend.' },
    { w: 'awkward', ipa: '/ˈɔːkwəd/', pos: 'adjective', m: 'uncomfortable or embarrassing', ex: 'There was an awkward silence after his joke.' },
    { w: 'knackered', ipa: '/ˈnækəd/', pos: 'adjective, informal', m: 'very tired', ex: 'I was knackered after the long walk home.' },
    { w: 'get on with', ipa: '/ˌɡet ˈɒn wɪð/', pos: 'phrasal verb', m: 'to have a friendly relationship with someone', ex: 'I get on really well with my colleagues.' },
    { w: 'bargain', ipa: '/ˈbɑːɡɪn/', pos: 'noun', m: 'something you buy for less than it is usually worth', ex: 'These boots were a real bargain.' },
    { w: 'catch up', ipa: '/ˌkætʃ ˈʌp/', pos: 'phrasal verb', m: 'to talk to someone you haven’t seen for a while', ex: 'Let’s meet for lunch and catch up.' },
    { w: 'overwhelmed', ipa: '/ˌəʊvəˈwelmd/', pos: 'adjective', m: 'feeling that there is too much to deal with', ex: 'I felt overwhelmed in my first week at work.' },
    { w: 'cheers', ipa: '/tʃɪəz/', pos: 'exclamation, informal', m: 'thanks', ex: 'Cheers for your help yesterday!' },
    { w: 'figure out', ipa: '/ˌfɪɡər ˈaʊt/', pos: 'phrasal verb', m: 'to understand or solve something after thinking about it', ex: 'I can’t figure out how this machine works.' },
    { w: 'brilliant', ipa: '/ˈbrɪliənt/', pos: 'adjective', m: 'very good, excellent', ex: 'The film was brilliant. You should see it.' },
    { w: 'queue', ipa: '/kjuː/', pos: 'noun', m: 'a line of people waiting for something', ex: 'There was a long queue at the post office.' },
    { w: 'chilly', ipa: '/ˈtʃɪli/', pos: 'adjective', m: 'cold, but not very cold', ex: 'It’s a bit chilly this morning, so take a jumper.' },
    { w: 'run out of', ipa: '/ˌrʌn ˈaʊt əv/', pos: 'phrasal verb', m: 'to use all of something so that none is left', ex: 'We’ve run out of milk again.' }
  ];

  var wotd = document.getElementById('wotd');
  if (wotd) {
    var d = new Date();
    /* a new word each calendar day (visitor’s own date), no server needed */
    var day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    var wi = day % WORDS.length;
    var box = wotd.querySelector('.wotd-body');
    var showWord = function () {
      var x = WORDS[wi];
      box.innerHTML =
        '<p class="wotd-word" lang="en-GB">' + esc(x.w) + '</p>' +
        '<p class="wotd-ipa"><span>' + esc(x.ipa) + '</span><span class="wotd-pos">' + esc(x.pos) + '</span></p>' +
        '<p class="wotd-mean">' + esc(x.m) + '</p>' +
        '<p class="wotd-ex">' + esc(x.ex) + '</p>';
    };
    /* keep the card the same height for every word, so nothing below it jumps */
    var fitHeight = function () {
      var keep = wi, max = 0;
      box.setAttribute('aria-live', 'off');
      box.style.minHeight = '';
      for (wi = 0; wi < WORDS.length; wi++) { showWord(); max = Math.max(max, box.offsetHeight); }
      wi = keep; showWord();
      if (max) box.style.minHeight = max + 'px';
      box.setAttribute('aria-live', 'polite');
    };
    showWord();
    fitHeight();
    var rt, lastW = innerWidth;
    addEventListener('resize', function () {
      if (innerWidth === lastW) return;
      lastW = innerWidth; clearTimeout(rt); rt = setTimeout(fitHeight, 200);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeight);
    var next = function () { wi = (wi + 1) % WORDS.length; showWord(); };
    wotd.querySelector('.wotd-next').addEventListener('click', function (e) { e.stopPropagation(); next(); });
    box.addEventListener('click', next);
  }

  /* ---------- Level test ---------- */
  var QUESTIONS = [
    { lv: 'A1', q: 'My sister ___ a teacher.', o: ['am', 'is', 'are', 'be'], a: 1,
      why: 'With he, she, it or one person, the verb “to be” is “is”.' },
    { lv: 'A2', q: 'I ___ to Spain last summer.', o: ['go', 'have gone', 'went', 'was go'], a: 2,
      why: '“Last summer” is a finished time, so we use the past simple: went.' },
    { lv: 'A2', q: 'She’s lived in this flat ___ 2019.', o: ['for', 'since', 'from', 'during'], a: 1,
      why: '“Since” goes with a point in time (since 2019), “for” with a period (for several years).' },
    { lv: 'B1', q: 'If it rains tomorrow, we ___ at home.', o: ['stay', 'will stay', 'would stay', 'stayed'], a: 1,
      why: 'A real possibility in the future: if + present simple, then will + verb.' },
    { lv: 'B1', q: 'The meeting has been ___ until next Friday.', o: ['put off', 'put out', 'put up', 'put away'], a: 0,
      why: '“Put off” means to move something to a later time.' },
    { lv: 'B2', q: 'I’m not used to ___ up so early.', o: ['get', 'getting', 'got', 'have got'], a: 1,
      why: 'After “be used to” we use the -ing form: I’m used to getting up early.' },
    { lv: 'B2', q: 'By the time we got to the cinema, the film ___.', o: ['already started', 'has already started', 'had already started', 'was already starting'], a: 2,
      why: 'The film started before we arrived, so we need the past perfect: had started.' },
    { lv: 'C1', q: 'No sooner had I sat down ___ the phone rang.', o: ['than', 'when', 'that', 'as'], a: 0,
      why: 'The fixed pair is “no sooner … than”. (With “hardly”, it’s “hardly … when”.)' }
  ];

  /* score → rough level, advice and books from the shop (codes from the catalogue) */
  var RESULTS = [
    { min: 0, lv: 'A1', t: 'Beginner',
      p: 'You know some basics, and the next step is plenty of very simple English. Short stories written for beginners are a good place to start.',
      books: ['rKWIM', 'coQEW'] },
    { min: 2, lv: 'A2', t: 'Elementary',
      p: 'You can manage everyday situations. Now it helps to read a lot of easy English, so short A2 stories are ideal.',
      books: ['5LyWR', 'pGuYQ', 'lH9Pk'] },
    { min: 4, lv: 'B1', t: 'Intermediate',
      p: 'You can get by in most situations. Longer stories and the first set of phrasal verbs will move you towards B2.',
      books: ['ImCs2', 'XUs3I', '8ApEs'] },
    { min: 6, lv: 'B2', t: 'Upper intermediate',
      p: 'Your English is solid. To sound more natural, work on phrasal verbs and the small mistakes that still slip through.',
      books: ['s8IAV', 'Wn5Pd', 'uE0n6'] },
    { min: 7, lv: 'C1', t: 'Advanced',
      p: 'You have an advanced level. From here, the details make the difference: word choice, prepositions and natural phrasing.',
      books: ['6K3SX', 'XNA67', 'uE0n6'] },
    { min: 8, lv: 'C1–C2', t: 'Advanced or proficient',
      p: 'Full marks. A short test like this can’t go higher, so a trial lesson is the best way to see whether you’re already at C2.',
      books: ['FLCYX', '6K3SX', 'SsREa'] }
  ];

  var lt = document.getElementById('lt');
  if (!lt) return;
  var stage = lt.querySelector('.lt-stage');
  var qi = 0, score = 0;

  var book = function (code) {
    try { if (typeof BOOKS !== 'undefined') { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].code === code) return BOOKS[i]; } } catch (e) {}
    return null;
  };

  function intro() {
    qi = 0; score = 0;
    stage.innerHTML =
      '<p class="lt-intro">Eight quick questions, from beginner to advanced. After each one you’ll see the right answer and why. At the end you’ll get a rough idea of your level.</p>' +
      '<button type="button" class="btn lt-go">Start the test</button>';
    stage.querySelector('.lt-go').addEventListener('click', function () { ask(); focusFirst(); });
  }

  function focusFirst() {
    var h = stage.querySelector('.lt-q');
    if (h) h.focus({ preventScroll: true });
  }

  function ask() {
    var Q = QUESTIONS[qi];
    var opts = Q.o.map(function (o, i) {
      return '<button type="button" class="lt-opt" data-i="' + i + '"><span class="lt-l">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>';
    }).join('');
    stage.innerHTML =
      '<div class="lt-top"><span>Question ' + (qi + 1) + ' of ' + QUESTIONS.length + '</span><span class="lt-lv">' + esc(Q.lv) + '</span></div>' +
      '<div class="lt-bar" aria-hidden="true"><i style="width:' + (qi / QUESTIONS.length * 100) + '%"></i></div>' +
      '<p class="lt-q" tabindex="-1">' + esc(Q.q).replace('___', '<span class="lt-gap">_____</span>') + '</p>' +
      '<div class="lt-opts" role="group" aria-label="Answers">' + opts + '</div>' +
      '<div class="lt-fb" aria-live="polite"></div>';
    stage.querySelectorAll('.lt-opt').forEach(function (b) { b.addEventListener('click', answer); });
  }

  function answer(e) {
    var Q = QUESTIONS[qi];
    var pick = +e.currentTarget.dataset.i;
    var ok = pick === Q.a;
    if (ok) score++;
    stage.querySelectorAll('.lt-opt').forEach(function (b) {
      var i = +b.dataset.i;
      b.disabled = true;
      if (i === Q.a) b.classList.add('is-right');
      else if (i === pick) b.classList.add('is-wrong');
    });
    stage.querySelector('.lt-bar i').style.width = ((qi + 1) / QUESTIONS.length * 100) + '%';
    var last = qi === QUESTIONS.length - 1;
    var fb = stage.querySelector('.lt-fb');
    fb.innerHTML =
      '<p class="lt-verdict ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'Correct.' : 'Not quite. The answer is “' + esc(Q.o[Q.a]) + '”.') + '</p>' +
      '<p class="lt-why">' + esc(Q.why) + '</p>' +
      '<button type="button" class="btn lt-next">' + (last ? 'See my result' : 'Next question') + '</button>';
    var nb = fb.querySelector('.lt-next');
    nb.addEventListener('click', function () {
      if (last) { result(); } else { qi++; ask(); focusFirst(); }
    });
    nb.focus({ preventScroll: true });
  }

  function result() {
    var R = RESULTS[0];
    RESULTS.forEach(function (r) { if (score >= r.min) R = r; });
    var bks = R.books.map(book).filter(Boolean).map(function (b) {
      return '<li><button type="button" class="lt-book" data-code="' + esc(b.code) + '">' +
        (b.cover ? '<img src="' + esc(b.cover) + '" alt="" loading="lazy" width="56" height="72">' : '') +
        '<span><b>' + esc(b.title) + '</b><small>' + esc(b.level || '') + (b.kind ? ' · ' + esc(b.kind) : '') + '</small></span></button></li>';
    }).join('');
    stage.innerHTML =
      '<div class="lt-res" tabindex="-1">' +
        '<div class="lt-res-head"><span class="lt-badge">' + esc(R.lv) + '</span><div><p class="lt-res-t">Your rough level: ' + esc(R.lv) + ' · ' + esc(R.t) + '</p><p class="lt-score">' + score + ' out of ' + QUESTIONS.length + ' correct</p></div></div>' +
        '<p class="lt-advice">' + esc(R.p) + '</p>' +
        (bks ? '<p class="lt-sub">Books from my shop for your level</p><ul class="lt-books">' + bks + '</ul>' : '') +
        '<div class="lt-cta"><a class="btn" href="./#books">See all books</a><a class="btn2" href="#contact">Book a free trial lesson</a></div>' +
        '<p class="lt-note">Eight questions give only a rough picture. In a free 30-minute trial lesson we’ll find your level properly.</p>' +
        '<button type="button" class="lt-again">Take the test again</button>' +
      '</div>';
    stage.querySelectorAll('.lt-book').forEach(function (b) {
      b.addEventListener('click', function () {
        if (typeof openBook === 'function') openBook(b.dataset.code);
        else location.hash = '#books';
      });
    });
    stage.querySelector('.lt-again').addEventListener('click', function () { intro(); var g = stage.querySelector('.lt-go'); if (g) g.focus({ preventScroll: true }); });
    stage.querySelector('.lt-res').focus({ preventScroll: true });
  }

  intro();
})();
