/* NOFI Practice Exams — the exam engine.
 *
 * Reads the tests from window.NOFI_EXAMS (filled by the content-*.js files),
 * shows the exam centre, runs each skill section with a countdown timer, scores
 * listening and reading automatically and lets students score writing and
 * speaking against the rubric. Everything stays in this browser (localStorage):
 * nothing is sent to NOFI.
 *
 * Routes (in the URL after #):
 *   #/                       exam centre
 *   #/t/<testId>             one test: its four skills and the total
 *   #/t/<testId>/<skill>     run (or review) one skill section
 *
 * UI text is written in English; site/assets/i18n.js swaps it for French.
 * Numbers sit in their own <span> so the English text nodes match its table.
 */
(function () {
  'use strict';

  var DATA = window.NOFI_EXAMS || { tracks: [] };
  var app = document.getElementById('exam-app');
  var RESULTS_KEY = 'nofi-exam-results';
  var RUN_KEY = 'nofi-exam-run';
  var NOFI_PASS = 0.6; // NOFI course work: 60 % to pass

  var SKILLS = {
    listening: { en: 'Listening', fr: 'Compréhension orale', icon: 'headphones' },
    reading: { en: 'Reading', fr: 'Compréhension écrite', icon: 'menu_book' },
    writing: { en: 'Writing', fr: 'Production écrite', icon: 'edit_note' },
    speaking: { en: 'Speaking', fr: 'Production orale', icon: 'record_voice_over' }
  };
  var ORDER = ['listening', 'reading', 'writing', 'speaking'];

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function paras(text) {
    return String(text).split(/\n{2,}/).map(function (p) {
      return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  function load(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function words(text) {
    var m = String(text || '').trim().match(/[^\s]+/g);
    return m ? m.length : 0;
  }
  // For text that i18n.js can't reach (dialogs, the tab title).
  function L(en, fr) { return document.documentElement.lang === 'fr' ? fr : en; }
  function round1(n) { return Math.round(n * 10) / 10; }
  function fmtScore(n) { return String(round1(n)).replace(/\.0$/, ''); }

  var TESTS = {};
  DATA.tracks.forEach(function (track) {
    track.tests.forEach(function (test) { test.track = track; TESTS[test.id] = test; });
  });
  function sectionOf(test, skill) {
    for (var i = 0; i < test.sections.length; i++) if (test.sections[i].skill === skill) return test.sections[i];
    return null;
  }
  function questionsOf(section) {
    var qs = [];
    (section.parts || []).forEach(function (part, pi) {
      part.questions.forEach(function (q, qi) { qs.push({ q: q, key: pi + '-' + qi }); });
    });
    return qs;
  }
  function sectionPoints(section) { return section.points || 25; }
  function isQuiz(section) { return section.skill === 'listening' || section.skill === 'reading'; }
  function hasAudio(section) { return (section.parts || []).some(function (p) { return p.audio; }); }
  // Book pages (images of the publisher's PDF), shown at full width; a click opens the page alone.
  function pagesHtml(pages, label) {
    return '<div class="flex flex-col gap-gutter-md">' + pages.map(function (src, i) {
      return '<figure class="' + CARD + ' overflow-hidden"><a href="' + esc(src) + '" target="_blank" rel="noopener" title="Open the page on its own">' +
        '<img src="' + esc(src) + '" alt="' + esc((label || 'Book page') + ' ' + (i + 1)) + '" loading="lazy" decoding="async" class="block w-full h-auto"></a></figure>';
    }).join('') + '</div>';
  }
  function refHtml(section, open) {
    if (!section.keyPages) return '';
    return '<details class="' + CARD + ' p-gutter-md"' + (open ? ' open' : '') + '><summary class="cursor-pointer font-body text-label-lg text-light-primary">' + esc(section.keyLabel || 'Answer key') + '</summary>' +
      '<div class="mt-gutter-md">' + pagesHtml(section.keyPages, section.keyLabel || 'Answer key') + '</div></details>';
  }
  function sectionCount(section) {
    if (section.practice) return (section.parts || []).reduce(function (a, p) { return a + (p.audio ? p.audio.length : 0); }, 0);
    if (isQuiz(section)) return questionsOf(section).length;
    return (section.tasks || []).length;
  }

  // ---------- results ----------
  function allResults() { return load(RESULTS_KEY, {}); }
  function resultFor(testId, skill) { var r = allResults()[testId]; return r ? r[skill] : null; }
  function saveResult(testId, skill, data) {
    var r = allResults();
    r[testId] = r[testId] || {};
    r[testId][skill] = data;
    save(RESULTS_KEY, r);
  }
  function clearResults(testId) {
    var r = allResults();
    delete r[testId];
    save(RESULTS_KEY, r);
  }
  function testSummary(test) {
    var r = allResults()[test.id] || {};
    var done = 0, score = 0, max = 0, minOk = true;
    var scored = test.sections.filter(function (s) { return !s.practice; });
    scored.forEach(function (s) {
      var res = r[s.skill];
      max += sectionPoints(s);
      if (res && res.final) {
        done++;
        score += res.score;
        if (test.scoring === 'delf' && res.score < 5) minOk = false;
      }
    });
    var complete = scored.length > 0 && done === scored.length;
    var passed = null;
    if (complete) {
      if (test.scoring === 'delf') passed = score >= max / 2 && minOk;
      else if (test.scoring === 'nofi') passed = score / max >= NOFI_PASS;
    }
    return { done: done, total: scored.length, score: score, max: max, complete: complete, passed: passed, minOk: minOk };
  }

  // ---------- in-progress run ----------
  var run = null;      // { testId, skill, endsAt, answers, recorded }
  var timerId = null;
  function saveRun() { if (run) save(RUN_KEY, run); }
  function clearRun() { run = null; try { localStorage.removeItem(RUN_KEY); } catch (e) { /* ignore */ } }
  function loadRun() { run = load(RUN_KEY, null); }

  // ---------- speech (listening) ----------
  var speech = window.speechSynthesis || null;
  var frVoices = [];
  function pickVoices() {
    if (!speech) return;
    var all = speech.getVoices() || [];
    var fr = all.filter(function (v) { return /^fr(-|_|$)/i.test(v.lang); });
    // One voice per person: France first, then Canada, then any other French; skip same-name repeats.
    function rank(v) { return /[-_]FR$/i.test(v.lang) ? 0 : /[-_]CA$/i.test(v.lang) ? 1 : 2; }
    fr.sort(function (a, b) { return rank(a) - rank(b); });
    var seen = {};
    frVoices = fr.filter(function (v) { var n = v.name.split(' ')[0]; if (seen[n]) return false; seen[n] = 1; return true; });
    if (!frVoices.length) frVoices = fr;
  }
  if (speech) {
    pickVoices();
    if (speech.addEventListener) speech.addEventListener('voiceschanged', pickVoices);
    else speech.onvoiceschanged = pickVoices;
  }
  var speechToken = 0;
  function stopSpeech() { speechToken++; if (speech) speech.cancel(); }
  // Reads the lines aloud, a sentence at a time (Chrome cuts off long utterances).
  // onDone(true) when finished; onDone(false) if the browser produced no speech at all.
  function speakLines(lines, rate, onDone) {
    stopSpeech();
    var token = speechToken;
    var queue = [], speakers = [];
    lines.forEach(function (line) {
      var who = line.s || 'N';
      if (speakers.indexOf(who) < 0) speakers.push(who);
      String(line.t).split(/(?<=[.!?…])\s+/).forEach(function (part, k) {
        queue.push({ t: part, who: speakers.indexOf(who), pause: k === 0 ? 450 : 150 });
      });
    });
    var i = 0, heard = false;
    function finish(ok) { if (token === speechToken) { speechToken++; onDone(ok); } }
    function next() {
      if (token !== speechToken) return;
      if (i >= queue.length) { finish(true); return; }
      var item = queue[i++];
      var u = new SpeechSynthesisUtterance(item.t);
      u.lang = 'fr-FR';
      if (frVoices.length) { u.voice = frVoices[item.who % frVoices.length]; u.lang = u.voice.lang; }
      u.rate = rate;
      u.pitch = frVoices.length > 1 ? 1 : [1, 0.8, 1.2][item.who % 3];
      u.onstart = function () { heard = true; };
      u.onend = function () {
        if (!heard) { finish(false); return; } // ended without ever starting: no audio here
        setTimeout(next, queue[i] ? queue[i].pause : 0);
      };
      u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') finish(heard); };
      speech.speak(u);
    }
    next();
  }

  // ---------- book recordings (listening) ----------
  var player = null; // the recording now playing: { audio, key }
  function stopAudio() {
    if (!player) return;
    var a = player.audio;
    player = null;
    a.pause();
    a.removeAttribute('src');
    a.load();
  }

  // ---------- recording (speaking) ----------
  var recordings = {}; // taskIndex -> blob URL (kept in memory only)
  var recorder = null, recStream = null, recTimer = null;
  function stopRecording() {
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    clearInterval(recTimer);
  }

  // ---------- shared bits of markup ----------
  function crumbs(items) {
    return '<nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-gutter-xs font-body text-label-sm text-light-on-surface-variant">' +
      items.map(function (it, i) {
        var sep = i ? '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">chevron_right</span>' : '';
        return sep + (it.href ? '<a href="' + it.href + '" class="hover:text-light-primary underline-offset-4 hover:underline">' + it.html + '</a>' : '<span class="text-light-primary">' + it.html + '</span>');
      }).join('') + '</nav>';
  }
  function chip(html, tone) {
    var cls = tone === 'red' ? 'bg-light-secondary-container text-light-on-secondary-container'
      : tone === 'navy' ? 'bg-light-primary-container text-light-on-primary-container'
      : tone === 'good' ? 'bg-[#D6F5E3] text-[#0B5130]'
      : 'bg-light-surface-container text-light-on-surface-variant';
    return '<span class="inline-flex w-fit shrink-0 whitespace-nowrap items-center gap-gutter-xs rounded-full ' + cls + ' px-gutter-sm py-gutter-xs font-mono text-mono-md">' + html + '</span>';
  }
  var BTN = 'inline-flex items-center justify-center gap-gutter-xs rounded-full px-gutter-lg py-gutter-md font-body text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-50 disabled:cursor-not-allowed';
  var BTN_RED = BTN + ' bg-light-secondary text-light-on-secondary hover:bg-light-primary';
  var BTN_NAVY = BTN + ' bg-light-primary text-light-on-primary hover:bg-light-primary-container';
  var BTN_LINE = BTN + ' border border-light-primary text-light-primary bg-light-surface-container-lowest hover:bg-light-primary hover:text-light-on-primary';
  var CARD = 'rounded-md border border-light-outline-variant bg-light-surface-container-lowest';

  function kindLabel(kind) {
    return kind === 'assignment' ? 'Assignment' : kind === 'exam' ? 'Final exam' : kind === 'practice' ? 'Book activities' : 'Mock exam';
  }

  // ---------- page: exam centre ----------
  function renderHub() {
    var groups = [
      { id: 'official', eyebrow: 'OFFICIAL EXAM PRACTICE', title: 'DELF, TCF and TEF mock exams', text: 'Timed practice in the format of the real exam, with the four skills scored the way the examiners do it.' },
      { id: 'book', eyebrow: 'FROM THE DELF BOOKS', title: 'Book mock exams with the original recordings', text: 'The mock exams of the DELF junior/scolaire and tout public books, from A1 to B2. You see the book’s pages, hear its recordings and fill in an answer sheet against the clock.' },
      { id: 'nofi', eyebrow: 'NOFI COURSE WORK', title: 'NOFI A1 and A2 assignments and exams', text: 'The assignments and end-of-level exams from your NOFI course. Each one tests all four skills.' }
    ];
    var html = '<section class="py-section-lg px-page-margin bg-light-surface-container-low border-b border-light-outline-variant">' +
      '<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">' +
      '<div class="lg:col-span-7 flex flex-col gap-gutter-lg">' +
      '<span class="font-mono text-mono-md text-light-secondary">NOFI EXAM CENTRE</span>' +
      '<h1 class="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">Practise like it’s exam day.</h1>' +
      '<p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">Mock exams for DELF A1, DELF A2, TCF Canada and TEF Canada, plus your NOFI A1 and A2 assignments and exams. Every test covers listening, reading, writing and speaking, and every section is timed.</p>' +
      '</div>' +
      '<aside class="lg:col-span-5 ' + CARD + ' rounded-lg p-gutter-xl flex flex-col gap-gutter-md" aria-label="How it works">' +
      '<h2 class="font-title text-title-lg text-light-primary">How it works</h2>' +
      '<ul class="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">' +
      li('timer', 'The timer starts when you press Start and keeps running if you leave the page. When it reaches zero, your answers are handed in.') +
      li('headphones', 'The book exams use the book’s original recordings. The other tests are read aloud by your browser’s French voice: DELF and NOFI recordings play twice, TCF and TEF recordings once.') +
      li('fact_check', 'Listening and reading are marked for you. For writing and speaking, you score yourself with the examiner’s rubric and compare with a model answer.') +
      li('lock', 'Your answers and scores stay on this device. Nothing is sent to NOFI.') +
      '</ul></aside></div></section>';

    groups.forEach(function (g) {
      var tracks = DATA.tracks.filter(function (t) { return t.group === g.id; });
      if (!tracks.length) return;
      html += '<section class="py-section-lg px-page-margin ' + (g.id === 'nofi' ? 'bg-light-surface-container-low border-y border-light-outline-variant' : 'bg-light-surface') + '">' +
        '<div class="max-w-7xl mx-auto flex flex-col gap-gutter-xl">' +
        '<div class="flex flex-col gap-gutter-sm max-w-3xl">' +
        '<span class="font-mono text-mono-md text-light-secondary">' + g.eyebrow + '</span>' +
        '<h2 class="font-headline text-headline-md md:text-headline-lg text-light-primary text-balance">' + g.title + '</h2>' +
        '<p class="font-body text-body-lg text-light-on-surface-variant text-pretty">' + g.text + '</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">' + tracks.map(trackCard).join('') + '</div>' +
        '</div></section>';
    });
    app.innerHTML = html;
    document.title = L('NOFI — Practice Exams', 'NOFI — Examens d’entraînement');
  }
  function li(icon, text) {
    return '<li class="flex gap-gutter-sm"><span class="material-symbols-outlined text-[20px] text-light-secondary shrink-0" aria-hidden="true">' + icon + '</span><span>' + text + '</span></li>';
  }
  function trackCard(track) {
    return '<article class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-md">' +
      '<div class="flex items-start justify-between gap-gutter-sm">' +
      '<div class="flex flex-col gap-gutter-xs"><h3 class="font-title text-title-lg text-light-primary">' + esc(track.name) + '</h3>' +
      '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + track.blurb + '</p></div>' +
      chip(esc(track.level), track.group === 'nofi' ? 'navy' : 'red') + '</div>' +
      '<ul class="flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant">' +
      track.tests.map(function (test) {
        var s = testSummary(test);
        var status = s.complete
          ? (s.passed === null ? chip('<span>' + Math.round(s.score / s.max * 100) + '%</span>', 'good')
            : s.passed ? chip('<span>Passed</span>', 'good') : chip('<span>Not yet</span>', 'red'))
          : s.done ? chip('<span>' + s.done + ' / ' + s.total + '</span>') : '';
        var mins = test.sections.reduce(function (a, sec) { return a + (sec.practice ? 0 : sec.minutes); }, 0);
        return '<li><a href="#/t/' + test.id + '" class="group flex items-center justify-between gap-gutter-md py-gutter-md">' +
          '<span class="flex flex-col gap-gutter-xs"><span class="font-body text-label-lg text-light-on-surface group-hover:text-light-primary">' + esc(test.title) + '</span>' +
          '<span class="flex flex-wrap items-center gap-gutter-sm font-body text-label-sm text-light-on-surface-variant"><span>' + kindLabel(test.kind) + '</span>' + (mins ? '<span aria-hidden="true">·</span><span class="font-mono">' + mins + ' min</span>' : '') + '</span></span>' +
          '<span class="flex items-center gap-gutter-sm shrink-0">' + status + '<span class="material-symbols-outlined text-light-secondary transition-transform duration-state-change group-hover:translate-x-1" aria-hidden="true">arrow_forward</span></span>' +
          '</a></li>';
      }).join('') + '</ul></article>';
  }

  // ---------- page: one test ----------
  function renderTest(test) {
    var s = testSummary(test);
    var r = allResults()[test.id] || {};
    var inRun = run && run.testId === test.id ? run.skill : null;
    var html = '<section class="py-section px-page-margin bg-light-surface-container-low border-b border-light-outline-variant">' +
      '<div class="max-w-5xl mx-auto flex flex-col gap-gutter-lg">' +
      crumbs([{ href: '#/', html: 'Exam centre' }, { html: esc(test.track.name) }]) +
      '<div class="flex flex-col gap-gutter-sm">' +
      '<span class="font-mono text-mono-md text-light-secondary"><span>' + esc(test.track.name.toUpperCase()) + '</span> · <span>' + kindLabel(test.kind).toUpperCase() + '</span></span>' +
      '<h1 class="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">' + esc(test.title) + '</h1>' +
      '<p class="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">' + test.intro + '</p></div>' +
      '</div></section>' +
      '<section class="py-section px-page-margin bg-light-surface"><div class="max-w-5xl mx-auto flex flex-col gap-gutter-xl">' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">';
    test.sections.forEach(function (sec, i) {
      var meta = SKILLS[sec.skill];
      var res = r[sec.skill];
      var status;
      if (sec.practice) status = chip('<span>Practice</span>', 'navy');
      else if (inRun === sec.skill) status = chip('<span class="material-symbols-outlined text-[16px]" aria-hidden="true">timer</span><span>In progress</span>', 'red');
      else if (res && res.final) status = chip('<span>' + fmtScore(res.score) + ' / ' + sectionPoints(sec) + '</span>', 'good');
      else if (res) status = chip('<span>Score it</span>', 'red');
      else status = chip('<span>Not started</span>');
      var count = sectionCount(sec);
      var unit = sec.practice ? (count === 1 ? 'recording' : 'recordings') : isQuiz(sec) ? (count === 1 ? 'question' : 'questions') : (count === 1 ? 'task' : 'tasks');
      var pages = (sec.pages || []).length;
      html += '<a href="#/t/' + test.id + '/' + sec.skill + '" class="group ' + CARD + ' p-gutter-lg flex flex-col gap-gutter-md hover:border-light-primary transition-colors duration-state-change">' +
        '<div class="flex items-start justify-between gap-gutter-sm">' +
        '<span class="flex items-center justify-center w-12 h-12 rounded-full bg-light-primary text-light-on-primary"><span class="material-symbols-outlined" aria-hidden="true">' + meta.icon + '</span></span>' +
        status + '</div>' +
        '<div class="flex flex-col gap-gutter-xs"><span class="font-mono text-mono-md text-light-on-surface-variant">' + (i + 1 < 10 ? '0' : '') + (i + 1) + ' · <span lang="fr">' + meta.fr + '</span></span>' +
        '<h2 class="font-title text-title-lg text-light-primary">' + meta.en + '</h2></div>' +
        '<div class="flex flex-wrap items-center gap-gutter-md font-body text-label-sm text-light-on-surface-variant mt-auto">' +
        (sec.practice
          ? '<span class="inline-flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">auto_stories</span><span class="font-mono">' + pages + '</span> <span>' + (pages === 1 ? 'page' : 'pages') + '</span></span>' +
            (count ? '<span class="inline-flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">headphones</span><span class="font-mono">' + count + '</span> <span>' + unit + '</span></span>' : '')
          : '<span class="inline-flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">timer</span><span class="font-mono">' + sec.minutes + ' min</span></span>' +
            '<span class="inline-flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">checklist</span><span class="font-mono">' + count + '</span> <span>' + unit + '</span></span>' +
            '<span class="inline-flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">grade</span><span class="font-mono">/' + sectionPoints(sec) + '</span></span>') +
        '</div></a>';
    });
    html += '</div>';

    if (!s.total) { html += '</div></section>'; app.innerHTML = html; document.title = 'NOFI — ' + test.title; return; }
    // Total
    var pct = s.max ? Math.round(s.score / s.max * 100) : 0;
    var verdict = '';
    if (s.complete) {
      if (test.scoring === 'delf') verdict = s.passed
        ? '<p class="font-body text-body-md text-light-on-primary-container">You reached the pass mark: at least 50 out of 100, and at least 5 out of 25 in every skill.</p>'
        : '<p class="font-body text-body-md text-light-on-primary-container"><span>' + (s.minOk ? 'You need 50 out of 100 to pass.' : 'You need at least 5 out of 25 in every skill, and 50 out of 100 overall.') + '</span> <span>Look at your weakest skill and try it again.</span></p>';
      else if (test.scoring === 'nofi') verdict = '<p class="font-body text-body-md text-light-on-primary-container">' + (s.passed ? 'Well done — you reached the NOFI pass mark of 60%.' : 'The NOFI pass mark is 60%. Review the answers and try the weakest skill again.') + '</p>';
      else verdict = '<p class="font-body text-body-md text-light-on-primary-container">This is a practice score, not an official NCLC / CLB result. Aim for 70% or more in every skill before your exam date.</p>';
    } else {
      verdict = '<p class="font-body text-body-md text-light-on-primary-container">Finish all four skills to see your total. You can take them in any order.</p>';
    }
    html += '<div class="rounded-lg bg-light-primary-container p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">' +
      '<div class="flex flex-col gap-gutter-xs max-w-2xl"><h2 class="font-headline text-headline-md text-light-on-primary">' + (s.complete ? (s.passed === false ? 'Not passed yet' : s.passed ? 'Passed' : 'Your total') : 'Your total') + '</h2>' + verdict + '</div>' +
      '<div class="flex flex-col items-start md:items-end gap-gutter-xs shrink-0"><span class="font-mono text-[40px] leading-none text-light-on-primary">' + fmtScore(s.score) + '<span class="text-title-lg text-light-on-primary-container"> / ' + s.max + '</span></span>' +
      '<span class="font-mono text-mono-md text-light-on-primary-container">' + s.done + ' / ' + s.total + ' · ' + pct + '%</span></div></div>';

    if (s.done) html += '<div><button type="button" data-act="reset-test" class="font-body text-label-lg text-light-secondary underline underline-offset-4 hover:text-light-primary">Clear my scores for this test</button></div>';
    html += '</div></section>';
    app.innerHTML = html;
    document.title = 'NOFI — ' + test.title;
  }

  // ---------- page: a section (intro → running → scoring → review) ----------
  function renderSection(test, section) {
    document.title = 'NOFI — ' + test.title + ' — ' + L(SKILLS[section.skill].en, SKILLS[section.skill].fr);
    var res = resultFor(test.id, section.skill);
    var active = run && run.testId === test.id && run.skill === section.skill;
    if (section.practice) {
      renderPractice(test, section);
    } else if (active) {
      if (Date.now() >= run.endsAt) { finishSection(test, section, true); return; }
      renderRunning(test, section);
    } else if (res && !res.final) {
      renderSelfScore(test, section, res);
    } else if (res) {
      renderReview(test, section, res);
    } else {
      renderIntro(test, section);
    }
  }

  function sectionHeader(test, section, extra) {
    var meta = SKILLS[section.skill];
    return '<section class="py-section px-page-margin bg-light-surface-container-low border-b border-light-outline-variant">' +
      '<div class="max-w-4xl mx-auto flex flex-col gap-gutter-lg">' +
      crumbs([{ href: '#/', html: 'Exam centre' }, { href: '#/t/' + test.id, html: esc(test.title) }, { html: meta.en }]) +
      '<div class="flex flex-col gap-gutter-sm"><span class="font-mono text-mono-md text-light-secondary">' + esc(test.track.name.toUpperCase()) + ' · <span lang="fr">' + meta.fr.toUpperCase() + '</span></span>' +
      '<h1 class="font-display text-display-md-mobile md:text-display-md text-light-primary">' + meta.en + '</h1></div>' +
      (extra || '') + '</div></section>';
  }

  function renderIntro(test, section) {
    var other = run && !(run.testId === test.id && run.skill === section.skill);
    var otherTest = other ? TESTS[run.testId] : null;
    var html = sectionHeader(test, section) +
      '<section class="py-section px-page-margin bg-light-surface"><div class="max-w-4xl mx-auto flex flex-col gap-gutter-xl">' +
      '<div class="' + CARD + ' p-gutter-xl flex flex-col gap-gutter-lg">' +
      '<dl class="grid grid-cols-3 gap-gutter-md">' +
      stat('Time', section.minutes + ' min') + stat(isQuiz(section) ? 'Questions' : 'Tasks', String(sectionCount(section))) + stat('Points', String(sectionPoints(section))) +
      '</dl>' +
      '<div class="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant" lang="fr"><h2 class="font-title text-title-md text-light-primary" lang="en">Instructions</h2>' + paras(section.instructions) + '</div>' +
      skillNote(section) +
      (section.note ? '<p class="font-body text-label-sm text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-md">' + section.note + '</p>' : '') +
      '</div>';
    if (otherTest) {
      html += '<div class="rounded-md border border-light-secondary bg-light-secondary-container p-gutter-lg flex flex-col gap-gutter-sm">' +
        '<p class="font-body text-body-md text-light-on-secondary-container">You have another section running: <a class="underline font-semibold" href="#/t/' + run.testId + '/' + run.skill + '">' + esc(otherTest.title) + ' — ' + SKILLS[run.skill].en + '</a>. Starting this one hands that one in.</p></div>';
    }
    html += '<div class="flex flex-wrap items-center gap-gutter-md">' +
      '<button type="button" data-act="start" class="' + BTN_RED + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true">timer</span><span>Start — the timer begins</span></button>' +
      '<a href="#/t/' + test.id + '" class="' + BTN_LINE + '"><span>Back to the test</span></a></div>' +
      '</div></section>';
    app.innerHTML = html;
  }
  function stat(label, value) {
    return '<div class="flex flex-col gap-gutter-xs rounded-md bg-light-surface-container-low p-gutter-md"><dt class="font-body text-label-sm text-light-on-surface-variant">' + label + '</dt><dd class="font-mono text-mono-md text-light-primary">' + esc(value) + '</dd></div>';
  }
  function skillNote(section) {
    if (section.skill === 'listening' && hasAudio(section)) {
      return '<p class="flex gap-gutter-sm font-body text-label-sm text-light-on-surface-variant"><span class="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">volume_up</span><span>' + ((section.parts[0].plays || 2) === 1 ? 'Turn your sound on. You hear the book’s original recording. It plays once and already contains the pauses and repeats of the real exam; you can pause it.' : 'Turn your sound on. You hear the book’s original recordings, and you can play each one twice.') + '</span></p>';
    }
    if (section.skill === 'listening') {
      return speech
        ? '<p class="flex gap-gutter-sm font-body text-label-sm text-light-on-surface-variant"><span class="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">volume_up</span><span>' + ((section.parts[0].plays || 2) === 1 ? 'Turn your sound on. Each recording is read by your browser’s French voice and plays only once, as in the real test.' : 'Turn your sound on. Each recording is read by your browser’s French voice and can be played twice.') + '</span></p>'
        : '<p class="flex gap-gutter-sm font-body text-label-sm text-light-secondary"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">volume_off</span><span>This browser can’t read the recordings aloud. Try Chrome, Edge or Safari; until then you can read the script instead.</span></p>';
    }
    if (section.skill === 'speaking') {
      return '<p class="flex gap-gutter-sm font-body text-label-sm text-light-on-surface-variant"><span class="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">mic</span><span>You can record yourself for each task and listen back. Your browser will ask to use the microphone. Recordings stay on this device and disappear when you close the page.</span></p>';
    }
    if (section.skill === 'writing') {
      return '<p class="flex gap-gutter-sm font-body text-label-sm text-light-on-surface-variant"><span class="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">keyboard</span><span>Type your answers in the boxes. A word counter shows how close you are to the length asked for.</span></p>';
    }
    return '';
  }

  function startSection(test, section) {
    if (run && !(run.testId === test.id && run.skill === section.skill)) {
      var prevTest = TESTS[run.testId], prevSec = prevTest && sectionOf(prevTest, run.skill);
      if (prevTest && prevSec) finishSection(prevTest, prevSec, false, true);
    }
    recordings = {};
    run = { testId: test.id, skill: section.skill, endsAt: Date.now() + section.minutes * 60000, answers: {}, plays: {} };
    saveRun();
    renderSection(test, section);
    window.scrollTo(0, 0);
  }

  // Running view
  function renderRunning(test, section) {
    var meta = SKILLS[section.skill];
    var bar = '<div id="exam-timerbar" class="sticky top-0 z-40 bg-light-primary text-light-on-primary px-page-margin py-gutter-sm shadow-md">' +
      '<div class="max-w-4xl mx-auto flex items-center justify-between gap-gutter-md">' +
      '<span class="flex items-center gap-gutter-sm font-body text-label-lg min-w-0"><span class="material-symbols-outlined" aria-hidden="true">' + meta.icon + '</span><span class="truncate">' + esc(test.title) + '</span></span>' +
      '<span class="flex items-center gap-gutter-md shrink-0">' +
      '<span id="exam-progress" class="hidden sm:inline font-mono text-mono-md text-light-on-primary-container"></span>' +
      '<span role="timer" aria-live="off" class="inline-flex items-center gap-gutter-xs rounded-full bg-light-on-primary/10 px-gutter-md py-gutter-xs"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">timer</span><span id="exam-clock" class="font-mono text-title-md tabular-nums">--:--</span></span>' +
      '</span></div></div>';
    var body = '';
    if (isQuiz(section)) body = renderQuestions(section);
    else if (section.skill === 'writing') body = renderWritingTasks(section);
    else body = renderSpeakingTasks(section);
    if (section.pages) body = bookColumns(section.pages, body);

    app.innerHTML = bar + sectionHeader(test, section) +
      '<section class="py-section px-page-margin bg-light-surface"><div class="' + (section.pages ? 'max-w-7xl' : 'max-w-4xl') + ' mx-auto flex flex-col gap-gutter-xl">' +
      body +
      '<div id="exam-timeup" class="hidden rounded-md border border-light-secondary bg-light-secondary-container p-gutter-md font-body text-body-md text-light-on-secondary-container" role="alert"></div>' +
      '<div class="flex flex-wrap items-center gap-gutter-md border-t border-light-outline-variant pt-gutter-lg">' +
      '<button type="button" data-act="submit" class="' + BTN_RED + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true">send</span><span>Hand in this section</span></button>' +
      '<a href="#/t/' + test.id + '" class="' + BTN_LINE + '"><span>Leave — the timer keeps running</span></a>' +
      '</div></div></section>';
    restoreAnswers(section);
    updateProgress(section);
    tick(test, section);
    clearInterval(timerId);
    timerId = setInterval(function () { tick(test, section); }, 1000);
  }

  // The book's pages on the left (they scroll on their own), the answer sheet on the right.
  function bookColumns(pages, right) {
    return '<div class="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-gutter-xl items-start">' +
      '<div class="lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto lg:pr-gutter-sm" tabindex="0" aria-label="Exam pages">' + pagesHtml(pages, 'Exam page') + '</div>' +
      '<div class="flex flex-col gap-gutter-xl">' + right + '</div></div>';
  }

  function tick(test, section) {
    if (!run) { clearInterval(timerId); return; }
    var left = (run.endsAt - Date.now()) / 1000;
    var clock = document.getElementById('exam-clock');
    if (clock) {
      clock.textContent = fmtTime(left);
      var barEl = document.getElementById('exam-timerbar');
      var hdr = document.querySelector('header.sticky');
      if (barEl && hdr) barEl.style.top = hdr.offsetHeight + 'px';
      if (barEl) {
        var low = left <= 60;
        barEl.classList.toggle('bg-light-secondary', low);
        barEl.classList.toggle('bg-light-primary', !low);
      }
    }
    if (left <= 0) {
      clearInterval(timerId);
      finishSection(test, section, true);
    }
  }

  function renderQuestions(section) {
    var n = 0;
    return section.parts.map(function (part, pi) {
      var head = '<div class="flex flex-col gap-gutter-sm">' +
        '<span class="font-mono text-mono-md text-light-secondary"><span>Part</span> ' + (pi + 1) + '</span>' +
        (part.title ? '<h2 class="font-title text-title-lg text-light-primary" lang="fr">' + esc(part.title) + '</h2>' : '') +
        (part.instructions ? '<p class="font-body text-body-md text-light-on-surface-variant" lang="fr">' + esc(part.instructions) + '</p>' : '') + '</div>';
      var media = '';
      if (section.skill === 'listening' && part.audio) {
        media = '<div class="rounded-md bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">' + part.audio.map(function (a, ai) {
          var key = pi + '.' + ai;
          return '<div class="flex flex-wrap items-center gap-gutter-md">' +
            (a.label ? '<span class="font-body text-label-lg text-light-on-surface" lang="fr">' + esc(a.label) + '</span>' : '') +
            '<button type="button" data-act="play" data-part="' + pi + '" data-key="' + key + '" class="' + BTN_NAVY + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true" data-role="icon">play_arrow</span><span data-role="label">Play the recording</span></button>' +
            '<span class="font-body text-label-sm text-light-on-surface-variant"><span>Plays left:</span> <span class="font-mono" data-plays="' + key + '">' + (part.plays || 2) + '</span></span>' +
            '<span class="font-mono text-mono-md text-light-on-surface-variant tabular-nums" data-prog="' + key + '"></span>' +
            '<p class="hidden w-full font-body text-label-sm text-light-secondary" data-err="' + key + '" role="alert"></p></div>';
        }).join('') + '</div>';
      } else if (section.skill === 'listening' && part.script) {
        var plays = part.plays || 2;
        media = '<div class="rounded-md bg-light-surface-container-low p-gutter-lg flex flex-wrap items-center gap-gutter-md">' +
          (speech ? '<button type="button" data-act="play" data-part="' + pi + '" data-key="' + pi + '" class="' + BTN_NAVY + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true" data-role="icon">play_arrow</span><span data-role="label">Play the recording</span></button>' +
            '<span class="font-body text-label-sm text-light-on-surface-variant"><span>Plays left:</span> <span class="font-mono" data-plays="' + pi + '">' + plays + '</span></span>' : '') +
          (speech ? '<div class="w-full" data-script="' + pi + '"></div>' : '') +
          (!speech ? '<details class="w-full"><summary class="cursor-pointer font-body text-label-lg text-light-primary">Read the script</summary><div class="mt-gutter-sm font-body text-body-md" lang="fr">' + scriptHtml(part) + '</div></details>' : '') +
          '</div>';
      } else if (part.text) {
        media = '<article class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-sm font-body text-body-lg text-light-on-surface" lang="fr">' +
          (part.doc ? '<span class="w-fit rounded-sm bg-light-surface-container-low px-gutter-sm py-gutter-xs font-body text-label-sm text-light-on-surface-variant">' + esc(part.doc) + '</span>' : '') +
          (part.heading ? '<h3 class="font-title text-title-md text-light-primary">' + esc(part.heading) + '</h3>' : '') +
          '<div class="flex flex-col gap-gutter-sm">' + paras(part.text) + '</div></article>';
      }
      if (part.pages) media += pagesHtml(part.pages, 'Page');
      if (part.sheet) {
        var rows = part.questions.map(function (q, qi) {
          n++;
          var key = pi + '-' + qi;
          return '<fieldset class="flex flex-wrap items-center gap-gutter-sm py-gutter-sm" data-q="' + key + '">' +
            '<legend class="sr-only">' + esc((part.title ? part.title + ', ' : '') + q.q) + '</legend>' +
            '<span class="' + (q.q.length > 14 ? 'w-full' : 'w-24') + ' shrink-0 font-body text-label-lg text-light-on-surface" lang="fr" aria-hidden="true">' + esc(q.q) + '</span>' +
            '<span class="flex flex-wrap gap-gutter-xs">' + q.options.map(function (opt, oi) {
              return '<label class="inline-flex items-center justify-center min-w-[2.75rem] rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs cursor-pointer font-mono text-mono-md hover:border-light-primary has-[:checked]:bg-light-primary has-[:checked]:text-light-on-primary has-[:checked]:border-light-primary has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-light-primary">' +
                '<input type="radio" class="sr-only" name="q-' + key + '" value="' + oi + '"><span lang="fr">' + esc(opt) + '</span></label>';
            }).join('') + '</span></fieldset>';
        }).join('');
        return '<div class="flex flex-col gap-gutter-md' + (pi ? ' border-t border-light-outline-variant pt-gutter-lg' : '') + '">' + head + media + '<div class="flex flex-col divide-y divide-light-outline-variant">' + rows + '</div></div>';
      }
      var qs = part.questions.map(function (q, qi) {
        n++;
        var key = pi + '-' + qi;
        return '<fieldset class="flex flex-col gap-gutter-sm" data-q="' + key + '">' +
          '<legend class="flex gap-gutter-sm font-body text-title-md text-light-on-surface mb-gutter-sm"><span class="font-mono text-mono-md text-light-on-primary bg-light-primary rounded-full w-7 h-7 flex items-center justify-center shrink-0">' + n + '</span><span lang="fr">' + esc(q.q) + '</span></legend>' +
          q.options.map(function (opt, oi) {
            return '<label class="flex items-center gap-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm cursor-pointer hover:border-light-primary has-[:checked]:border-light-primary has-[:checked]:bg-light-surface-container-low">' +
              '<input type="radio" class="text-light-primary focus:ring-light-primary" name="q-' + key + '" value="' + oi + '">' +
              '<span class="font-mono text-mono-md text-light-on-surface-variant">' + String.fromCharCode(65 + oi) + '</span>' +
              '<span class="font-body text-body-md" lang="fr">' + esc(opt) + '</span></label>';
          }).join('') + '</fieldset>';
      }).join('');
      return '<div class="flex flex-col gap-gutter-lg' + (pi ? ' border-t border-light-outline-variant pt-gutter-xl' : '') + '">' + head + media + '<div class="flex flex-col gap-gutter-lg">' + qs + '</div></div>';
    }).join('');
  }
  function scriptHtml(part) {
    return part.script.map(function (l) {
      return '<p>' + (l.s && l.s !== 'N' ? '<strong>' + esc(l.s) + ' :</strong> ' : '') + esc(l.t) + '</p>';
    }).join('');
  }

  function renderWritingTasks(section) {
    return section.tasks.map(function (task, ti) {
      return '<div class="flex flex-col gap-gutter-md' + (ti ? ' border-t border-light-outline-variant pt-gutter-xl' : '') + '">' +
        '<span class="font-mono text-mono-md text-light-secondary"><span>Task</span> ' + (ti + 1) + '</span>' +
        '<h2 class="font-title text-title-lg text-light-primary" lang="fr">' + esc(task.title) + '</h2>' +
        '<div class="' + CARD + ' p-gutter-lg font-body text-body-lg flex flex-col gap-gutter-sm" lang="fr">' + paras(task.prompt) + '</div>' +
        '<label class="flex flex-col gap-gutter-xs"><span class="sr-only">Your answer</span>' +
        '<textarea data-task="' + ti + '" rows="10" lang="fr" spellcheck="false" class="w-full rounded-md border-light-outline bg-light-surface-container-lowest font-body text-body-lg focus:border-light-primary focus:ring-light-primary" placeholder="Write your answer here"></textarea></label>' +
        '<p class="font-body text-label-sm text-light-on-surface-variant"><span>Words:</span> <span class="font-mono" data-wc="' + ti + '">0</span>' +
        (task.minWords ? ' · <span>at least</span> <span class="font-mono">' + task.minWords + '</span>' : '') + '</p></div>';
    }).join('');
  }

  function renderSpeakingTasks(section) {
    var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    return (section.prep ? '<div class="rounded-md bg-light-surface-container-low p-gutter-lg flex gap-gutter-sm font-body text-body-md text-light-on-surface-variant"><span class="material-symbols-outlined text-light-secondary" aria-hidden="true">schedule</span><span lang="fr">' + esc(section.prep) + '</span></div>' : '') +
      section.tasks.map(function (task, ti) {
        return '<div class="flex flex-col gap-gutter-md' + (ti ? ' border-t border-light-outline-variant pt-gutter-xl' : '') + '">' +
          '<span class="font-mono text-mono-md text-light-secondary"><span>Task</span> ' + (ti + 1) + ' · <span class="font-mono">' + fmtTime(task.seconds) + '</span></span>' +
          '<h2 class="font-title text-title-lg text-light-primary" lang="fr">' + esc(task.title) + '</h2>' +
          '<div class="' + CARD + ' p-gutter-lg font-body text-body-lg flex flex-col gap-gutter-sm" lang="fr">' + paras(task.prompt) + '</div>' +
          (task.hints ? '<ul class="flex flex-wrap gap-gutter-sm" lang="fr">' + task.hints.map(function (h) { return '<li class="rounded-sm bg-light-surface-container-low px-gutter-sm py-gutter-xs font-body text-label-sm text-light-on-surface">' + esc(h) + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="flex flex-wrap items-center gap-gutter-md">' +
          (canRec ? '<button type="button" data-act="record" data-task="' + ti + '" data-seconds="' + task.seconds + '" class="' + BTN_NAVY + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true">mic</span><span data-role="label">Record my answer</span></button>' +
            '<span class="font-mono text-mono-md text-light-on-surface-variant" data-rectime="' + ti + '"></span>'
            : '<span class="font-body text-label-sm text-light-on-surface-variant">This browser can’t record. Answer out loud, and time yourself with the clock above.</span>') +
          '<label class="inline-flex items-center gap-gutter-sm font-body text-label-lg text-light-on-surface cursor-pointer"><input type="checkbox" data-done="' + ti + '" class="rounded text-light-primary focus:ring-light-primary"><span>I answered this task</span></label>' +
          '</div><div data-audio="' + ti + '"></div></div>';
      }).join('');
  }

  function restoreAnswers(section) {
    var a = run.answers || {};
    Object.keys(a).forEach(function (k) {
      if (isQuiz(section)) {
        var el = app.querySelector('input[name="q-' + k + '"][value="' + a[k] + '"]');
        if (el) el.checked = true;
      } else if (section.skill === 'writing') {
        var ta = app.querySelector('textarea[data-task="' + k + '"]');
        if (ta) { ta.value = a[k]; var wc = app.querySelector('[data-wc="' + k + '"]'); if (wc) wc.textContent = words(a[k]); }
      } else {
        var cb = app.querySelector('input[data-done="' + k + '"]');
        if (cb) cb.checked = !!a[k];
      }
    });
    Object.keys(run.plays || {}).forEach(function (key) {
      var left = sectionPlays(section, key) - run.plays[key];
      var el = app.querySelector('[data-plays="' + key + '"]');
      if (el) el.textContent = Math.max(0, left);
      if (left <= 0) disablePlay(key);
    });
    Object.keys(recordings).forEach(function (ti) { showRecording(ti); });
  }
  function sectionPlays(section, key) { return section.parts[parseInt(key, 10)].plays || 2; }
  function disablePlay(key) {
    var btn = app.querySelector('button[data-act="play"][data-key="' + key + '"]');
    if (btn) { btn.disabled = true; setPlayLabel(btn, 'No plays left', 'play_arrow'); }
  }
  function setPlayLabel(btn, text, icon) {
    btn.querySelector('[data-role="label"]').textContent = text;
    var ic = btn.querySelector('[data-role="icon"]');
    if (ic && icon) ic.textContent = icon;
  }
  function refreshPlayButtons(section) {
    app.querySelectorAll('button[data-act="play"]').forEach(function (b) {
      var k = b.getAttribute('data-key');
      var used = (run && run.plays[k]) || 0;
      var l = sectionPlays(section, k) - used;
      b.disabled = l <= 0;
      setPlayLabel(b, l <= 0 ? 'No plays left' : used ? 'Play again' : 'Play the recording', 'play_arrow');
    });
  }
  function updateProgress(section) {
    var el = document.getElementById('exam-progress');
    if (!el || !run) return;
    var total = sectionCount(section), done = 0;
    if (isQuiz(section)) done = Object.keys(run.answers).length;
    else if (section.skill === 'writing') done = section.tasks.filter(function (t, i) { return words(run.answers[i]) > 0; }).length;
    else done = section.tasks.filter(function (t, i) { return run.answers[i]; }).length;
    el.textContent = done + ' / ' + total;
  }

  function showRecording(ti) {
    var box = app.querySelector('[data-audio="' + ti + '"]');
    if (box && recordings[ti]) box.innerHTML = '<audio controls src="' + recordings[ti] + '" class="w-full max-w-md"></audio>';
  }

  function toggleRecord(btn) {
    var ti = btn.getAttribute('data-task');
    var label = btn.querySelector('[data-role="label"]');
    if (recorder && recorder.state === 'recording') { stopRecording(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recStream = stream;
      var chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      recorder.onstop = function () {
        recStream.getTracks().forEach(function (t) { t.stop(); });
        if (recordings[ti]) URL.revokeObjectURL(recordings[ti]);
        recordings[ti] = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
        app.querySelectorAll('button[data-act="record"]').forEach(function (b) { b.disabled = false; });
        label.textContent = 'Record again';
        btn.classList.remove('bg-light-secondary');
        var t = app.querySelector('[data-rectime="' + ti + '"]'); if (t) t.textContent = '';
        showRecording(ti);
        var cb = app.querySelector('input[data-done="' + ti + '"]');
        if (cb && !cb.checked) { cb.checked = true; run.answers[ti] = true; saveRun(); updateProgress(sectionOf(TESTS[run.testId], run.skill)); }
      };
      recorder.start();
      app.querySelectorAll('button[data-act="record"]').forEach(function (b) { if (b !== btn) b.disabled = true; });
      label.textContent = 'Stop recording';
      btn.classList.add('bg-light-secondary');
      var limit = +btn.getAttribute('data-seconds'), started = Date.now();
      var timeEl = app.querySelector('[data-rectime="' + ti + '"]');
      clearInterval(recTimer);
      recTimer = setInterval(function () {
        var el = (Date.now() - started) / 1000;
        if (timeEl) timeEl.textContent = fmtTime(el) + ' / ' + fmtTime(limit);
        if (el >= limit) stopRecording();
      }, 250);
    }).catch(function () {
      label.textContent = 'Microphone blocked';
      btn.disabled = true;
    });
  }

  function playPart(btn) {
    if (!run) return;
    var test = TESTS[run.testId], section = sectionOf(test, run.skill);
    var pi = btn.getAttribute('data-part');
    if (section.parts[pi].audio) { playRecording(btn, section, btn.getAttribute('data-key')); return; }
    var used = run.plays[pi] || 0, max = sectionPlays(section, pi);
    if (used >= max) return;
    run.plays[pi] = used + 1;
    saveRun();
    var left = max - run.plays[pi];
    var playsEl = app.querySelector('[data-plays="' + pi + '"]');
    if (playsEl) playsEl.textContent = left;
    app.querySelectorAll('button[data-act="play"]').forEach(function (b) { b.disabled = true; });
    var label = btn.querySelector('[data-role="label"]');
    label.textContent = 'Playing…';
    speakLines(section.parts[pi].script, section.rate || 0.9, function (ok) {
      if (!run) return;
      if (!ok) {
        // The browser gave no sound: give the play back and show the script instead.
        run.plays[pi] = used;
        saveRun();
        if (playsEl) playsEl.textContent = max - used;
        showScript(section, pi);
      }
      refreshPlayButtons(section);
    });
  }

  // A book recording: the play is counted once sound starts. While it plays, the button pauses and resumes it.
  function playRecording(btn, section, key) {
    if (player && player.key === key) {
      if (player.audio.paused) player.audio.play(); else player.audio.pause();
      return;
    }
    if (player) return;
    var max = sectionPlays(section, key), used = run.plays[key] || 0;
    if (used >= max) return;
    var parts = key.split('.');
    var audio = new Audio(section.parts[parts[0]].audio[+parts[1] || 0].src);
    audio.preload = 'auto';
    player = { audio: audio, key: key };
    var started = false;
    var prog = app.querySelector('[data-prog="' + key + '"]');
    var err = app.querySelector('[data-err="' + key + '"]');
    if (err) err.classList.add('hidden');
    app.querySelectorAll('button[data-act="play"]').forEach(function (b) { if (b !== btn) b.disabled = true; });
    setPlayLabel(btn, 'Loading…', 'hourglass_top');
    function mine() { return player && player.audio === audio; }
    audio.addEventListener('playing', function () {
      if (!mine()) return;
      if (!started && run) {
        started = true;
        run.plays[key] = used + 1;
        saveRun();
        var el = app.querySelector('[data-plays="' + key + '"]');
        if (el) el.textContent = max - run.plays[key];
      }
      setPlayLabel(btn, 'Pause', 'pause');
    });
    audio.addEventListener('pause', function () { if (mine() && !audio.ended) setPlayLabel(btn, 'Resume', 'play_arrow'); });
    audio.addEventListener('timeupdate', function () {
      if (mine() && prog && isFinite(audio.duration)) prog.textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
    });
    audio.addEventListener('ended', function () {
      if (!mine()) return;
      player = null;
      if (prog) prog.textContent = '';
      refreshPlayButtons(section);
    });
    audio.addEventListener('error', function () {
      if (!mine()) return;
      player = null;
      if (prog) prog.textContent = '';
      if (err) {
        err.textContent = started ? 'The recording stopped. Check your connection; you can play it again if you have plays left.' : 'The recording could not be loaded. Check your connection and try again — your play was not used.';
        err.classList.remove('hidden');
      }
      refreshPlayButtons(section);
    });
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { /* reported by the error event, or the user pressed again */ });
  }

  function showScript(section, pi) {
    var box = app.querySelector('[data-script="' + pi + '"]');
    if (!box || box.innerHTML) return;
    box.innerHTML = '<p class="font-body text-label-sm text-light-secondary mb-gutter-sm">Your browser didn’t play any sound, so your play was not used. Check that your sound is on and try again, or read the script below.</p>' +
      '<details class="rounded-md bg-light-surface-container-lowest p-gutter-md"><summary class="cursor-pointer font-body text-label-lg text-light-primary">Read the script</summary><div class="mt-gutter-sm font-body text-body-md flex flex-col gap-gutter-xs" lang="fr">' + scriptHtml(section.parts[pi]) + '</div></details>';
  }

  // Hand in
  function finishSection(test, section, timeUp, quiet) {
    clearInterval(timerId);
    stopSpeech();
    stopAudio();
    stopRecording();
    var answers = (run && run.answers) || {};
    var data = { at: Date.now(), answers: answers, timeUp: !!timeUp };
    if (isQuiz(section) && !section.selfCheck) {
      // Each question can carry its own weight (q.points), as in the DELF where exercises differ.
      var qs = questionsOf(section), right = 0, got = 0, total = 0;
      qs.forEach(function (it) {
        var w = it.q.points || 1;
        total += w;
        if (answers[it.key] != null && +answers[it.key] === it.q.answer) { right++; got += w; }
      });
      data.right = right;
      data.count = qs.length;
      data.score = Math.round(got / total * sectionPoints(section) * 2) / 2;
      data.final = true;
    } else {
      data.final = false;
    }
    saveResult(test.id, section.skill, data);
    clearRun();
    if (quiet) return;
    if (timeUp) flash = 'Time is up — your answers were handed in.';
    route();
    window.scrollTo(0, 0);
  }
  var flash = '';
  function flashHtml() {
    if (!flash) return '';
    var h = '<div class="max-w-4xl mx-auto w-full rounded-md border border-light-secondary bg-light-secondary-container p-gutter-md font-body text-body-md text-light-on-secondary-container" role="status">' + esc(flash) + '</div>';
    flash = '';
    return h;
  }

  // Self-assessment for writing / speaking
  function rubricOf(section) {
    return section.rubric;
  }
  function renderSelfScore(test, section, res) {
    var rubric = rubricOf(section);
    var answersHtml = isQuiz(section) ? answerSummary(section, res) : section.tasks.map(function (task, ti) {
      var mine = section.skill === 'writing'
        ? '<div class="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md font-body text-body-md whitespace-pre-wrap min-h-[3rem]" lang="fr">' + (res.answers[ti] ? esc(res.answers[ti]) : '<em class="text-light-on-surface-variant" lang="en">No answer</em>') + '</div>' +
          '<p class="font-body text-label-sm text-light-on-surface-variant"><span>Words:</span> <span class="font-mono">' + words(res.answers[ti]) + '</span>' + (task.minWords ? ' · <span>at least</span> <span class="font-mono">' + task.minWords + '</span>' : '') + '</p>'
        : (recordings[ti] ? '<audio controls src="' + recordings[ti] + '" class="w-full max-w-md"></audio>' : '<p class="font-body text-label-sm text-light-on-surface-variant">' + (res.answers[ti] ? 'You answered this task out loud.' : 'You skipped this task.') + '</p>');
      return '<div class="flex flex-col gap-gutter-sm' + (ti ? ' border-t border-light-outline-variant pt-gutter-lg' : '') + '">' +
        '<span class="font-mono text-mono-md text-light-secondary"><span>Task</span> ' + (ti + 1) + '</span>' +
        '<h3 class="font-title text-title-md text-light-primary" lang="fr">' + esc(task.title) + '</h3>' +
        '<h4 class="font-body text-label-lg text-light-on-surface">' + (section.skill === 'writing' ? 'Your answer' : 'Your recording') + '</h4>' + mine +
        modelHtml(task) + '</div>';
    }).join('');

    var rubricHtml = rubric.map(function (c, ci) {
      var opts = '';
      for (var p = 0; p <= c.max; p += (c.step || 1)) {
        opts += '<label class="inline-flex items-center justify-center min-w-[2.75rem] rounded-full border border-light-outline-variant px-gutter-sm py-gutter-xs cursor-pointer font-mono text-mono-md hover:border-light-primary has-[:checked]:bg-light-primary has-[:checked]:text-light-on-primary has-[:checked]:border-light-primary">' +
          '<input type="radio" class="sr-only" name="rub-' + ci + '" value="' + p + '">' + fmtScore(p) + '</label>';
      }
      return '<fieldset class="flex flex-col gap-gutter-sm py-gutter-md' + (ci ? ' border-t border-light-outline-variant' : '') + '">' +
        '<legend class="flex flex-col gap-gutter-xs mb-gutter-sm"><span class="font-body text-label-lg text-light-on-surface">' + esc(c.label) + ' <span class="font-mono text-mono-md text-light-on-surface-variant">/' + c.max + '</span></span>' +
        (c.hint ? '<span class="font-body text-label-sm text-light-on-surface-variant">' + esc(c.hint) + '</span>' : '') + '</legend>' +
        '<div class="flex flex-wrap gap-gutter-sm">' + opts + '</div></fieldset>';
    }).join('');
    var rubricMax = rubric.reduce(function (a, c) { return a + c.max; }, 0);

    app.innerHTML = sectionHeader(test, section, flashHtml()) +
      '<section class="py-section px-page-margin bg-light-surface"><div class="max-w-4xl mx-auto flex flex-col gap-gutter-xl">' +
      '<div class="flex flex-col gap-gutter-sm"><span class="font-mono text-mono-md text-light-secondary">STEP 2 OF 2</span>' +
      '<h2 class="font-headline text-headline-md text-light-primary">Score yourself like an examiner</h2>' +
      '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + (isQuiz(section)
        ? 'This book has no answer key for this section. Check each answer against the ' + (section.skill === 'listening' ? 'transcript' : 'texts on the exam pages') + ', count the points you earned in each exercise, and enter them below. Your teacher at NOFI can check them with you.'
        : 'Compare your answers with the model answers, then give yourself a mark for each line of the rubric. Be strict — examiners are. Your teacher at NOFI can also mark these with you.') + '</p></div>' +
      '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-lg">' + (isQuiz(section) ? '<h3 class="font-title text-title-md text-light-primary">Your answers</h3>' : '') + answersHtml + '</div>' +
      refHtml(section, true) +
      '<form id="rubric-form" class="' + CARD + ' p-gutter-lg flex flex-col">' +
      '<h2 class="font-title text-title-lg text-light-primary mb-gutter-sm">Rubric</h2>' + rubricHtml +
      '<div class="flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-lg">' +
      '<p class="font-body text-label-lg text-light-on-surface"><span>Your mark:</span> <span id="rub-total" class="font-mono">0</span> <span class="font-mono text-light-on-surface-variant">/ ' + rubricMax + '</span></p>' +
      '<button type="submit" class="' + BTN_RED + '"><span>Save my score</span></button></div>' +
      '<p id="rub-error" class="hidden mt-gutter-sm font-body text-label-sm text-light-error" role="alert">Give a mark for every line of the rubric.</p>' +
      '</form></div></section>';
  }
  function answerSummary(section, res) {
    return section.parts.map(function (part, pi) {
      return '<div class="flex flex-col gap-gutter-xs' + (pi ? ' border-t border-light-outline-variant pt-gutter-md' : '') + '">' +
        '<h4 class="font-body text-label-lg text-light-on-surface" lang="fr">' + esc(part.title || ('Part ' + (pi + 1))) + '</h4>' +
        '<p class="flex flex-wrap gap-gutter-xs">' + part.questions.map(function (q, qi) {
          var m = res.answers[pi + '-' + qi];
          return '<span class="inline-flex items-center gap-gutter-xs rounded-sm bg-light-surface-container-low px-gutter-sm py-gutter-xs font-mono text-mono-md"><span class="text-light-on-surface-variant" lang="fr">' + esc(q.q) + '</span> <strong class="text-light-primary" lang="fr">' + (m == null ? '—' : esc(q.options[m])) + '</strong></span>';
        }).join('') + '</p></div>';
    }).join('');
  }
  function modelHtml(task) {
    if (!task.model) return '';
    return '<details class="rounded-md bg-light-surface-container-low p-gutter-md"><summary class="cursor-pointer font-body text-label-lg text-light-primary">See a model answer</summary>' +
      '<div class="mt-gutter-sm font-body text-body-md text-light-on-surface flex flex-col gap-gutter-sm" lang="fr">' + paras(task.model) + '</div></details>';
  }

  function saveSelfScore(test, section) {
    var rubric = rubricOf(section), raw = 0, max = 0, missing = false, marks = [];
    rubric.forEach(function (c, ci) {
      max += c.max;
      var el = app.querySelector('input[name="rub-' + ci + '"]:checked');
      if (!el) missing = true; else { raw += +el.value; marks.push(+el.value); }
    });
    if (missing) { document.getElementById('rub-error').classList.remove('hidden'); return; }
    var res = resultFor(test.id, section.skill) || {};
    res.marks = marks;
    res.raw = raw;
    res.score = Math.round(raw / max * sectionPoints(section) * 2) / 2;
    res.final = true;
    saveResult(test.id, section.skill, res);
    route();
    window.scrollTo(0, 0);
  }

  // Review after scoring
  function renderReview(test, section, res) {
    var body = '';
    if (isQuiz(section) && section.selfCheck) {
      body = '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-md"><h3 class="font-title text-title-md text-light-primary">Your answers</h3>' + answerSummary(section, res) + '</div>' +
        rubricList(section, res) + refHtml(section);
    } else if (isQuiz(section)) {
      var n = 0;
      body = section.parts.map(function (part, pi) {
        var qs = part.questions.map(function (q, qi) {
          n++;
          var key = pi + '-' + qi, mine = res.answers[key];
          var ok = mine != null && +mine === q.answer;
          return '<li class="flex flex-col gap-gutter-xs py-gutter-md' + (qi ? ' border-t border-light-outline-variant' : '') + '">' +
            '<p class="flex gap-gutter-sm font-body text-label-lg text-light-on-surface"><span class="material-symbols-outlined text-[20px] ' + (ok ? 'text-[#0B7A43]' : 'text-light-error') + '" aria-hidden="true">' + (ok ? 'check_circle' : 'cancel') + '</span><span class="sr-only">' + (ok ? 'Correct' : 'Wrong') + '</span><span class="font-mono text-mono-md">' + n + '.</span> <span lang="fr">' + esc(q.q) + '</span></p>' +
            '<p class="pl-gutter-xl font-body text-body-md text-light-on-surface-variant">' +
            (ok ? '' : '<span>Your answer:</span> <span lang="fr">' + (mine == null ? '—' : esc(q.options[mine])) + '</span><br>') +
            '<span>Correct answer:</span> <strong class="text-light-on-surface" lang="fr">' + esc(q.options[q.answer]) + '</strong></p>' +
            (q.why ? '<p class="pl-gutter-xl font-body text-label-sm text-light-on-surface-variant" lang="fr">' + esc(q.why) + '</p>' : '') + '</li>';
        }).join('');
        var extra = section.skill === 'listening' && part.script
          ? '<details class="rounded-md bg-light-surface-container-low p-gutter-md"><summary class="cursor-pointer font-body text-label-lg text-light-primary">Read the script</summary><div class="mt-gutter-sm font-body text-body-md flex flex-col gap-gutter-xs" lang="fr">' + scriptHtml(part) + '</div></details>'
          : '';
        return '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-sm"><span class="font-mono text-mono-md text-light-secondary"><span>Part</span> ' + (pi + 1) + '</span>' +
          (part.title ? '<h3 class="font-title text-title-md text-light-primary" lang="fr">' + esc(part.title) + '</h3>' : '') + extra + '<ol>' + qs + '</ol></div>';
      }).join('') + refHtml(section);
    } else {
      body = '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-lg">' + section.tasks.map(function (task, ti) {
        return '<div class="flex flex-col gap-gutter-sm' + (ti ? ' border-t border-light-outline-variant pt-gutter-lg' : '') + '"><span class="font-mono text-mono-md text-light-secondary"><span>Task</span> ' + (ti + 1) + '</span>' +
          '<h3 class="font-title text-title-md text-light-primary" lang="fr">' + esc(task.title) + '</h3>' +
          (section.skill === 'writing' ? '<div class="rounded-md border border-light-outline-variant p-gutter-md font-body text-body-md whitespace-pre-wrap" lang="fr">' + (res.answers[ti] ? esc(res.answers[ti]) : '—') + '</div>' : (recordings[ti] ? '<audio controls src="' + recordings[ti] + '" class="w-full max-w-md"></audio>' : '')) +
          modelHtml(task) + '</div>';
      }).join('') + '</div>' + rubricList(section, res) + refHtml(section);
    }
    var nextSkill = null;
    var r = allResults()[test.id] || {};
    for (var i = 0; i < test.sections.length; i++) {
      var sk = test.sections[i].skill;
      if (!r[sk] || !r[sk].final) { nextSkill = sk; break; }
    }
    var summary = '<div class="rounded-lg bg-light-primary-container p-gutter-xl flex flex-wrap items-center justify-between gap-gutter-lg">' +
      '<div class="flex flex-col gap-gutter-xs"><span class="font-mono text-mono-md text-light-on-primary-container">' + (res.timeUp ? 'HANDED IN WHEN TIME RAN OUT' : 'HANDED IN') + '</span>' +
      '<h2 class="font-headline text-headline-md text-light-on-primary">Your score</h2>' +
      (res.count != null ? '<p class="font-body text-body-md text-light-on-primary-container"><span class="font-mono">' + res.right + ' / ' + res.count + '</span> <span>correct answers</span></p>' : '<p class="font-body text-body-md text-light-on-primary-container">Self-assessed with the rubric.</p>') +
      '</div><span class="font-mono text-[40px] leading-none text-light-on-primary">' + fmtScore(res.score) + '<span class="text-title-lg text-light-on-primary-container"> / ' + sectionPoints(section) + '</span></span></div>';

    app.innerHTML = sectionHeader(test, section, flashHtml()) +
      '<section class="py-section px-page-margin bg-light-surface"><div class="max-w-4xl mx-auto flex flex-col gap-gutter-xl">' +
      summary +
      '<div class="flex flex-wrap items-center gap-gutter-md">' +
      (nextSkill ? '<a href="#/t/' + test.id + '/' + nextSkill + '" class="' + BTN_RED + '"><span>Next:</span> <span>' + SKILLS[nextSkill].en + '</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span></a>' : '<a href="#/t/' + test.id + '" class="' + BTN_RED + '"><span>See my total</span><span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span></a>') +
      '<button type="button" data-act="retake" class="' + BTN_LINE + '"><span class="material-symbols-outlined text-title-md" aria-hidden="true">restart_alt</span><span>Try this section again</span></button></div>' +
      '<h2 class="font-headline text-headline-md text-light-primary">Review</h2>' + body +
      '</div></section>';
  }

  function rubricList(section, res) {
    return '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-sm"><h3 class="font-title text-title-md text-light-primary">Your rubric</h3><ul class="flex flex-col divide-y divide-light-outline-variant">' +
      rubricOf(section).map(function (c, ci) {
        return '<li class="flex items-center justify-between gap-gutter-md py-gutter-sm font-body text-body-md"><span>' + esc(c.label) + '</span><span class="font-mono text-mono-md">' + fmtScore((res.marks || [])[ci] || 0) + ' / ' + c.max + '</span></li>';
      }).join('') + '</ul></div>';
  }

  // ---------- page: book activities (no timer, no score) ----------
  function renderPractice(test, section) {
    var audio = '';
    (section.parts || []).forEach(function (part) {
      if (!part.audio) return;
      audio += '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-md">' +
        (part.title ? '<h2 class="font-title text-title-md text-light-primary" lang="fr">' + esc(part.title) + '</h2>' : '') +
        '<ul class="flex flex-col gap-gutter-md">' + part.audio.map(function (a) {
          return '<li class="flex flex-col gap-gutter-xs"><span class="font-body text-label-lg text-light-on-surface" lang="fr">' + esc(a.label) + '</span>' +
            '<audio controls preload="none" src="' + esc(a.src) + '" class="w-full"></audio></li>';
        }).join('') + '</ul></div>';
    });
    var side = '<div class="' + CARD + ' p-gutter-lg flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">' +
      '<h2 class="font-title text-title-md text-light-primary">How to use these pages</h2><div class="flex flex-col gap-gutter-sm">' + paras(section.instructions) + '</div></div>' +
      audio + refHtml(section);
    app.innerHTML = sectionHeader(test, section) +
      '<section class="py-section px-page-margin bg-light-surface"><div class="max-w-7xl mx-auto flex flex-col gap-gutter-xl">' +
      bookColumns(section.pages, side) +
      '<div><a href="#/t/' + test.id + '" class="' + BTN_LINE + '"><span>Back to the activities</span></a></div>' +
      '</div></section>';
  }

  // ---------- events ----------
  app.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var p = parsed();
    var test = p.test, section = test && p.skill ? sectionOf(test, p.skill) : null;
    var act = btn.getAttribute('data-act');
    if (act === 'start' && section) startSection(test, section);
    else if (act === 'submit' && section) {
      var unanswered = 0;
      if (isQuiz(section)) unanswered = sectionCount(section) - Object.keys(run.answers).length;
      if (unanswered > 0 && !window.confirm(unanswered === 1 ? L('One question has no answer. Hand in anyway?', 'Une question n’a pas de réponse. Remettre quand même ?') : unanswered + L(' questions have no answer. Hand in anyway?', ' questions n’ont pas de réponse. Remettre quand même ?'))) return;
      finishSection(test, section, false);
    }
    else if (act === 'play') playPart(btn);
    else if (act === 'record') toggleRecord(btn);
    else if (act === 'retake' && section) {
      var r = allResults();
      if (r[test.id]) { delete r[test.id][section.skill]; save(RESULTS_KEY, r); }
      route();
    }
    else if (act === 'reset-test' && test) {
      if (window.confirm(L('Clear your scores for this test? Your answers will be deleted from this device.', 'Effacer vos résultats pour ce test ? Vos réponses seront supprimées de cet appareil.'))) {
        clearResults(test.id);
        if (run && run.testId === test.id) clearRun();
        route();
      }
    }
  });
  app.addEventListener('change', function (e) {
    if (!run) return;
    var t = e.target;
    var section = sectionOf(TESTS[run.testId], run.skill);
    if (t.type === 'radio' && t.name.indexOf('q-') === 0) { run.answers[t.name.slice(2)] = +t.value; saveRun(); updateProgress(section); }
    else if (t.matches('input[data-done]')) { var k = t.getAttribute('data-done'); if (t.checked) run.answers[k] = true; else delete run.answers[k]; saveRun(); updateProgress(section); }
  });
  app.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('textarea[data-task]') && run) {
      var k = t.getAttribute('data-task');
      run.answers[k] = t.value;
      var wc = app.querySelector('[data-wc="' + k + '"]');
      if (wc) wc.textContent = words(t.value);
      saveRun();
      updateProgress(sectionOf(TESTS[run.testId], run.skill));
    }
    if (t.closest('#rubric-form')) {
      var total = 0;
      app.querySelectorAll('#rubric-form input:checked').forEach(function (el) { total += +el.value; });
      document.getElementById('rub-total').textContent = fmtScore(total);
    }
  });
  app.addEventListener('submit', function (e) {
    if (e.target.id !== 'rubric-form') return;
    e.preventDefault();
    var p = parsed();
    if (p.test && p.skill) saveSelfScore(p.test, sectionOf(p.test, p.skill));
  });
  // The same run can be open in two tabs: keep them in step.
  window.addEventListener('storage', function (e) { if (e.key === RUN_KEY || e.key === RESULTS_KEY) { loadRun(); route(); } });

  // ---------- routing ----------
  function parsed() {
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    if (parts[0] !== 't') return {};
    var test = TESTS[parts[1]];
    var skill = test && parts[2] && sectionOf(test, parts[2]) ? parts[2] : null;
    return { test: test, skill: skill };
  }
  var lastRoute = '';
  function route() {
    clearInterval(timerId);
    stopSpeech();
    stopAudio();
    loadRun();
    var p = parsed();
    if (run && !TESTS[run.testId]) clearRun();
    if (p.test && p.skill) renderSection(p.test, sectionOf(p.test, p.skill));
    else if (p.test) renderTest(p.test);
    else renderHub();
    if (location.hash !== lastRoute) { lastRoute = location.hash; var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', function () { stopRecording(); route(); window.scrollTo(0, 0); });
  window.addEventListener('beforeunload', function (e) {
    if (run && document.getElementById('exam-clock')) { e.preventDefault(); e.returnValue = ''; }
  });
  route();
})();
