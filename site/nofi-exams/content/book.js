/* NOFI Practice Exams — the DELF book material (A1 to B2): the four mock exams and the activities of
 * "DELF A1 junior/scolaire", and the two web mock exams of its web pack.
 *
 * The pages (book/…/pNN.jpg) are images of the publisher's PDFs and the recordings
 * (book/…/*.m4a) are the publisher's audio tracks, converted to mono AAC. Nothing of the book is
 * retyped here: the student reads the page, hears the track and fills in an answer sheet.
 * Only the web pack has an answer key, so the web exams are marked automatically; the junior
 * exams are checked against the book's transcript (self-check, rubric per exercise).
 */
(function () {
  'use strict';
  var E = window.NOFI_EXAMS, R = E.rubrics;
  var BASE = 'book/';

  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function pages(dir, from, to) {
    var out = [];
    for (var i = from; i <= to; i++) out.push(BASE + dir + '/p' + pad(i, 2) + '.jpg');
    return out;
  }
  var ABC = ['A', 'B', 'C'];
  var YESNO = ['Oui', 'Non'];
  var IMAGES = ['A', 'B', 'C', 'D', 'E', 'F'];

  // One exercise of an answer sheet: n questions with the same choices.
  // keys (optional) are the right choices as written in the options; pts spreads the exercise's points.
  function exercise(title, n, options, keys, pts, extra) {
    var qs = [];
    for (var i = 0; i < n; i++) {
      var q = { q: 'Question ' + (i + 1), options: options };
      if (keys) { q.answer = options.indexOf(keys[i]); q.points = pts / n; }
      qs.push(q);
    }
    var part = { title: title, sheet: true, questions: qs };
    for (var k in extra) part[k] = extra[k];
    return part;
  }
  // Exercise 4 of the listening paper: write the dialogue number under each picture.
  function matching(title, dialogues, keys, pts, extra) {
    var options = [];
    for (var d = 1; d <= dialogues; d++) options.push(String(d));
    options.push('—');
    var qs = IMAGES.map(function (img, i) {
      var q = { q: 'Image ' + img, options: options };
      if (keys) { q.answer = options.indexOf(keys[i]); q.points = pts / IMAGES.length; }
      return q;
    });
    var part = { title: title, instructions: 'Pour chaque image, choisissez le numéro du dialogue. « — » : aucun dialogue.', sheet: true, questions: qs };
    for (var k in extra) part[k] = extra[k];
    return part;
  }
  var EX_LISTEN = [4, 4, 4, 8, 5];
  var EX_READ = [6, 6, 6, 7];
  function perExercise(points) {
    return points.map(function (max, i) { return { label: 'Exercice ' + (i + 1), max: max }; });
  }

  var WRITING = 'Lisez les consignes sur la page du livre et écrivez vos réponses dans les cadres ci-dessous.';
  function writingTasks() {
    return [
      { title: 'Exercice 1 — Compléter une fiche', prompt: 'Recopiez la fiche de la page et complétez chaque ligne (une ligne par information).' },
      { title: 'Exercice 2 — Écrire un message', prompt: 'Écrivez le message demandé sur la page (40 à 50 mots).', minWords: 40 }
    ];
  }
  function speakingTasks() {
    return [
      { title: 'Partie 1 — Entretien dirigé', prompt: 'Présentez-vous et répondez aux questions de l’examinateur : nom, âge, famille, études, goûts…', seconds: 60 },
      { title: 'Partie 2 — Échange d’informations', prompt: 'Avec les mots de la page, posez des questions à l’examinateur.', seconds: 120 },
      { title: 'Partie 3 — Dialogue simulé', prompt: 'Jouez la situation de la page : saluez, demandez, achetez, payez, remerciez.', seconds: 120 }
    ];
  }
  var PREP = 'Avant les parties 2 et 3, vous avez 10 minutes pour vous préparer avec la page du livre.';

  // ======================= DELF A1 junior/scolaire — the book's four mock exams =======================
  // Per exam: listening on pages 1–3 (one track for the whole paper), reading pages 4–8,
  // writing and speaking pages 8–11; transcripts at the end of the book.
  var JUNIOR = [
    { n: 1, track: 98, write: [8, 9], speak: [9, 10], transcript: [10, 11] },
    { n: 2, track: 99, write: [9, 9], speak: [9, 10], transcript: [11, 11] },
    { n: 3, track: 100, write: [9, 9], speak: [10, 11], transcript: [11, 12] },
    { n: 4, track: 101, write: [9, 9], speak: [10, 11], transcript: [12, 13] }
  ];
  function juniorExam(x) {
    var dir = 'junior/epreuve-' + x.n;
    var listen = [
      exercise('Exercice 1', 4, ABC),
      exercise('Exercice 2', 4, ABC),
      exercise('Exercice 3', 4, ABC),
      matching('Exercice 4', 5),
      exercise('Exercice 5', 5, YESNO)
    ];
    listen[0].audio = [{ label: 'Piste ' + x.track + ' — toute l’épreuve', src: BASE + dir + '/piste-' + pad(x.track, 3) + '.m4a' }];
    listen[0].plays = 1;
    listen[0].instructions = 'L’enregistrement contient toute l’épreuve : les consignes, les pauses et les deux écoutes de chaque document. Lancez-le et ne l’arrêtez pas, comme le jour de l’examen.';
    return {
      id: 'book-junior-' + x.n, title: 'Épreuve blanche ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Mock exam ' + x.n + ' from the DELF A1 junior/scolaire book: the book’s pages and its original recording. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.',
      sections: [
        {
          skill: 'listening', minutes: 25, points: 25, selfCheck: true,
          pages: pages(dir, 1, 3),
          instructions: 'Lisez les questions des pages 1 à 3, puis lancez l’enregistrement. Il dure environ 16 minutes et contient les deux écoutes de chaque document. Cochez vos réponses sur la feuille de réponses.',
          parts: listen,
          rubric: perExercise(EX_LISTEN),
          keyPages: pages('junior/transcriptions', x.transcript[0], x.transcript[1]), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: 30, points: 25, selfCheck: true,
          pages: pages(dir, 4, 8),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: [exercise('Exercice 1', 5, ABC), exercise('Exercice 2', 5, ABC), exercise('Exercice 3', 5, ABC), exercise('Exercice 4', 5, ABC)],
          rubric: perExercise(EX_READ)
        },
        {
          skill: 'writing', minutes: 30, points: 25, rubric: R.writingA1,
          pages: pages(dir, x.write[0], x.write[1]),
          instructions: WRITING,
          tasks: writingTasks()
        },
        {
          skill: 'speaking', minutes: 20, points: 25, rubric: R.speakingA1, prep: PREP,
          pages: pages(dir, x.speak[0], x.speak[1]),
          instructions: 'L’épreuve orale dure 5 à 7 minutes, en trois parties. Regardez les pages du livre, préparez-vous, puis enregistrez chaque partie.',
          tasks: speakingTasks(),
          keyPages: pages('junior/grille-po', 1, 1), keyLabel: 'The examiner’s marking grid'
        }
      ]
    };
  }

  // The book's activities: pages and recordings to work through freely, with the transcripts.
  function tracks(list, dir) {
    return list.map(function (t) { return { label: t[0], src: BASE + dir + '/piste-' + pad(t[1], 3) + '.m4a' }; });
  }
  function activityRange(firstActivity, firstTrack, count) {
    var out = [];
    for (var i = 0; i < count; i++) out.push(['Activité ' + (firstActivity + i) + ' — piste ' + (firstTrack + i), firstTrack + i]);
    return out;
  }
  var activities = {
    id: 'book-junior-activities', title: 'Activités du livre', kind: 'practice', scoring: 'percent',
    intro: 'The practice activities of the DELF A1 junior/scolaire book, skill by skill. No timer and no score: read the page, play the track as often as you like, then check yourself with the transcript.',
    sections: [
      {
        skill: 'listening', practice: true, minutes: 0,
        pages: pages('junior/activites-co', 1, 18),
        instructions: 'Partie A (pages 1–7), B (8–12), C (13–16) et E (17–18). Chaque activité a sa piste : le numéro est à côté du casque sur la page.\n\nÉcoutez, répondez sur une feuille, puis vérifiez avec la transcription.',
        parts: [
          { title: 'Partie A — Identifier un événement', audio: tracks(activityRange(12, 15, 10), 'junior/activites-co') },
          { title: 'Partie B — Identifier une activité', audio: tracks(activityRange(12, 37, 6), 'junior/activites-co') },
          { title: 'Partie C — Comprendre des instructions', audio: tracks(activityRange(12, 56, 7), 'junior/activites-co') },
          { title: 'Partie E — Identifier des objets', audio: tracks(activityRange(14, 93, 3), 'junior/activites-co') }
        ],
        keyPages: pages('junior/transcriptions', 1, 9), keyLabel: 'Transcripts of the activities'
      },
      {
        skill: 'reading', practice: true, minutes: 0,
        pages: pages('junior/activites-ce', 1, 17),
        instructions: 'Lisez chaque document et répondez aux questions sur une feuille. Le lexique du livre vous aide avec les mots nouveaux.',
        keyPages: pages('junior/lexique', 1, 7), keyLabel: 'The book’s vocabulary list (lexique)'
      },
      {
        skill: 'writing', practice: true, minutes: 0,
        pages: pages('junior/activites-pe', 1, 5),
        instructions: 'Faites les activités d’écriture sur une feuille ou sur l’ordinateur. Montrez vos textes à votre professeur NOFI.'
      },
      {
        skill: 'speaking', practice: true, minutes: 0,
        pages: pages('junior/activites-po', 1, 4),
        instructions: 'Entraînez-vous à voix haute avec un camarade ou votre professeur : un joue le client, l’autre le vendeur. La grille de l’examinateur montre ce qui compte.',
        keyPages: pages('junior/grille-po', 1, 1), keyLabel: 'The examiner’s marking grid'
      }
    ]
  };

  E.tracks.push({
    id: 'book-delf-a1-junior', group: 'book', name: 'DELF A1 junior/scolaire', level: 'A1',
    blurb: 'The book’s four mock exams with their original recordings, plus all its practice activities.',
    tests: JUNIOR.map(juniorExam).concat([activities])
  });

  // ======================= DELF A2 and B1 junior/scolaire — the books' four mock exams each =======================
  // No answer key in these books either: every listening and reading paper is checked with the transcript.
  function choose(title, labels, options, instructions) {
    return {
      title: title, instructions: instructions, sheet: true,
      questions: labels.map(function (l) { return { q: l, options: options }; })
    };
  }
  function levelExam(L, x) {
    var dir = 'junior-' + L.id + '/epreuve-' + x.n;
    var listen = L.listening();
    if (x.tracks.length === 1) {
      listen[0].audio = [{ label: 'Piste ' + x.tracks[0] + ' — toute l’épreuve', src: BASE + dir + '/piste-' + pad(x.tracks[0], 3) + '.m4a' }];
      listen[0].plays = 1;
      listen[0].instructions = 'L’enregistrement contient toute l’épreuve : les consignes, les pauses et les deux écoutes de chaque document. Lancez-le et ne l’arrêtez pas, comme le jour de l’examen.';
    } else {
      x.tracks.forEach(function (t, i) {
        listen[i].audio = [{ label: 'Piste ' + t, src: BASE + dir + '/piste-' + pad(t, 3) + '.m4a' }];
        listen[i].plays = 1;
      });
    }
    return {
      id: 'book-junior-' + L.id + '-' + x.n, title: 'Épreuve blanche ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Mock exam ' + x.n + ' from the ' + L.book + ' book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.',
      sections: [
        {
          skill: 'listening', minutes: L.minutes[0], points: 25, selfCheck: true,
          pages: pages(dir, x.listen[0], x.listen[1]),
          instructions: x.tracks.length === 1
            ? 'Lisez les questions sur les pages du livre, puis lancez l’enregistrement. Il contient toute l’épreuve, avec les deux écoutes de chaque document. Cochez vos réponses sur la feuille de réponses.'
            : 'Une piste par exercice. Chaque piste contient les consignes, les pauses et les deux écoutes : écoutez-la une fois, sans l’arrêter si possible. Cochez vos réponses sur la feuille de réponses.',
          parts: listen,
          rubric: perExercise(L.listenPoints),
          keyPages: pages('junior-' + L.id + '/transcriptions', x.transcript[0], x.transcript[1]), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: L.minutes[1], points: 25, selfCheck: true,
          pages: pages(dir, x.read[0], x.read[1]),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: L.reading(),
          rubric: perExercise(L.readPoints)
        },
        {
          skill: 'writing', minutes: L.minutes[2], points: 25, rubric: L.writingRubric,
          pages: pages(dir, x.write[0], x.write[1]),
          instructions: WRITING,
          tasks: L.writingTasks
        },
        {
          skill: 'speaking', minutes: L.minutes[3], points: 25, rubric: L.speakingRubric, prep: L.prep,
          pages: pages(dir, x.speak[0], x.speak[1]),
          instructions: L.speakingIntro,
          tasks: L.speakingTasks,
          keyPages: pages('junior-' + L.id + '/grille-po', 1, 1), keyLabel: 'The examiner’s marking grid'
        }
      ]
    };
  }

  var A2 = {
    id: 'a2', book: 'DELF A2 junior/scolaire', minutes: [30, 30, 45, 25],
    listenPoints: [6, 6, 6, 7], readPoints: [6, 6, 6, 7],
    listening: function () {
      return [
        exercise('Exercice 1', 6, ABC), exercise('Exercice 2', 6, ABC), exercise('Exercice 3', 6, ABC),
        choose('Exercice 4', ['Dialogue 1', 'Dialogue 2', 'Dialogue 3', 'Dialogue 4'], IMAGES, 'Pour chaque dialogue, choisissez la situation (A à F). Deux situations ne servent pas.')
      ];
    },
    reading: function () {
      return [
        choose('Exercice 1', ['Personne a', 'Personne b', 'Personne c', 'Personne d', 'Personne e', 'Personne f', 'Personne g', 'Personne h'], ['1', '2', '3', '4', '5', '6', '—'], 'Pour chaque personne, choisissez le document. « — » : aucun document (deux personnes).'),
        exercise('Exercice 2', 6, ABC), exercise('Exercice 3', 6, ABC), exercise('Exercice 4', 5, ABC)
      ];
    },
    writingRubric: R.writingA2,
    writingTasks: [
      { title: 'Exercice 1 — Décrire un événement ou raconter une expérience', prompt: 'Écrivez le texte demandé sur la page du livre (60 mots minimum).', minWords: 60 },
      { title: 'Exercice 2 — Inviter, remercier, s’excuser, demander, informer', prompt: 'Répondez au message de la page du livre (60 mots minimum).', minWords: 60 }
    ],
    speakingRubric: R.speakingA2,
    prep: 'Avant les parties 2 et 3, vous avez 10 minutes pour vous préparer avec la page du livre.',
    speakingIntro: 'L’épreuve orale dure 6 à 8 minutes, en trois parties. Regardez la page du livre, préparez-vous, puis enregistrez chaque partie.',
    speakingTasks: [
      { title: 'Partie 1 — Entretien dirigé', prompt: 'Parlez de vous, de votre famille, de vos goûts et de vos activités.', seconds: 90 },
      { title: 'Partie 2 — Monologue suivi', prompt: 'Choisissez un des sujets de la page et parlez pendant deux minutes.', seconds: 120 },
      { title: 'Partie 3 — Exercice en interaction', prompt: 'Jouez la situation de la page avec l’examinateur.', seconds: 240 }
    ]
  };
  var B1_GRID = [];
  for (var an = 1; an <= 4; an++) for (var cr = 1; cr <= 4; cr++) B1_GRID.push('Annonce ' + an + ' · critère ' + cr);
  var B1 = {
    id: 'b1', book: 'DELF B1 junior/scolaire', minutes: [25, 45, 45, 25],
    listenPoints: [9, 8, 8], readPoints: [9, 8, 8],
    listening: function () {
      return [exercise('Exercice 1', 6, ABC), exercise('Exercice 2', 7, ABC), exercise('Exercice 3', 7, ABC)];
    },
    reading: function () {
      var grid = choose('Exercice 1 — Tableau', B1_GRID, YESNO, 'Pour chaque document, cochez OUI ou NON pour chacun des quatre critères (dans l’ordre de la page).');
      return [
        grid,
        choose('Exercice 1 — Votre choix', ['Document choisi'], ['1', '2', '3', '4'], 'Quel document correspond à tous les critères ?'),
        exercise('Exercice 2', 7, ABC), exercise('Exercice 3', 7, ABC)
      ];
    },
    writingRubric: [
      { label: 'Did what the task asks (type of text, reader, 160 words)', max: 5 },
      { label: 'Gives and explains my opinion clearly, with examples', max: 5 },
      { label: 'Organised text with linking words', max: 5 },
      { label: 'Vocabulary: range and accuracy', max: 5 },
      { label: 'Grammar: range and accuracy', max: 5 }
    ],
    writingTasks: [
      { title: 'Expression d’une attitude personnelle', prompt: 'Écrivez le texte demandé sur la page du livre (160 mots minimum) : donnez votre opinion et expliquez-la avec des exemples.', minWords: 160 }
    ],
    speakingRubric: [
      { label: 'Talked about myself, my experiences and my plans', max: 5 },
      { label: 'Handled the situation in the role-play', max: 5 },
      { label: 'Presented the topic and defended a clear point of view', max: 5 },
      { label: 'Vocabulary and grammar', max: 5 },
      { label: 'Pronunciation and fluency', max: 5 }
    ],
    prep: 'Avant la partie 3, vous avez 10 minutes pour préparer le document de la page du livre.',
    speakingIntro: 'L’épreuve orale dure environ 15 minutes, en trois parties. Regardez la page du livre, préparez-vous, puis enregistrez chaque partie.',
    speakingTasks: [
      { title: 'Partie 1 — Entretien dirigé', prompt: 'Parlez de vous, de vos activités, de vos projets.', seconds: 180 },
      { title: 'Partie 2 — Exercice en interaction', prompt: 'Tirez un sujet de la page et jouez la situation avec l’examinateur.', seconds: 240 },
      { title: 'Partie 3 — Expression d’un point de vue', prompt: 'Présentez le thème du document de la page et donnez votre opinion.', seconds: 420 }
    ]
  };

  E.tracks.push({
    id: 'book-delf-a2-junior', group: 'book', name: 'DELF A2 junior/scolaire', level: 'A2',
    blurb: 'The book’s four A2 mock exams with their original recordings.',
    tests: [
      { n: 1, tracks: [95, 96, 97, 98], listen: [1, 4], read: [5, 9], write: [10, 10], speak: [10, 11], transcript: [9, 10] },
      { n: 2, tracks: [99, 100, 101, 102], listen: [1, 4], read: [5, 8], write: [9, 10], speak: [10, 10], transcript: [10, 11] },
      { n: 3, tracks: [103], listen: [1, 4], read: [5, 9], write: [10, 11], speak: [12, 13], transcript: [11, 12] },
      { n: 4, tracks: [104], listen: [1, 4], read: [5, 9], write: [10, 11], speak: [12, 12], transcript: [12, 14] }
    ].map(function (x) { return levelExam(A2, x); })
  });
  E.tracks.push({
    id: 'book-delf-b1-junior', group: 'book', name: 'DELF B1 junior/scolaire', level: 'B1',
    blurb: 'The book’s four B1 mock exams with their original recordings.',
    tests: [
      { n: 1, tracks: [44, 45, 46], listen: [1, 3], read: [3, 7], write: [8, 8], speak: [8, 9], transcript: [17, 18] },
      { n: 2, tracks: [47, 48, 49], listen: [1, 3], read: [4, 7], write: [8, 8], speak: [8, 9], transcript: [18, 19] },
      { n: 3, tracks: [50, 51, 52], listen: [1, 3], read: [3, 6], write: [7, 7], speak: [7, 8], transcript: [19, 20] },
      { n: 4, tracks: [53, 54, 55], listen: [1, 3], read: [3, 6], write: [7, 7], speak: [7, 8], transcript: [20, 21] }
    ].map(function (x) { return levelExam(B1, x); })
  });

  // ======================= DELF A1 — the two web mock exams (with answer key) =======================
  // Pages: listening 1–3, reading 4–7, writing 8, speaking 9. One track per listening exercise.
  var WEB = [
    {
      n: 1, firstTrack: 1, key: [1, 2],
      listen: [['B', 'C', 'A', 'A'], ['C', 'B', 'A', 'B'], ['A', 'B', 'A', 'C'], ['2', '4', '3', '1', '—', '—'], ['Non', 'Oui', 'Non', 'Oui', 'Oui']],
      read: [['B', 'A', 'B', 'C', 'C'], ['A', 'A', 'B', 'B', 'B'], ['B', 'A', 'B', 'B', 'A'], ['B', 'C', 'A', 'A', 'C']]
    },
    {
      n: 2, firstTrack: 6, key: [3, 4],
      listen: [['C', 'B', 'C', 'A'], ['A', 'A', 'C', 'A'], ['C', 'B', 'A', 'B'], ['—', '4', '3', '—', '1', '2'], ['Non', 'Non', 'Oui', 'Oui', 'Non']],
      read: [['B', 'A', 'C', 'B', 'B'], ['C', 'B', 'C', 'B', 'B'], ['C', 'C', 'B', 'A', 'B'], ['B', 'A', 'B', 'C', 'A']]
    }
  ];
  function webExam(x) {
    var dir = 'web/epreuve-' + x.n;
    function track(i) {
      var t = x.firstTrack + i;
      return { audio: [{ label: 'Piste ' + t, src: BASE + dir + '/piste_' + pad(t, 3) + '.m4a' }], plays: 1 };
    }
    var listen = [
      exercise('Exercice 1', 4, ABC, x.listen[0], 4, track(0)),
      exercise('Exercice 2', 4, ABC, x.listen[1], 4, track(1)),
      exercise('Exercice 3', 4, ABC, x.listen[2], 4, track(2)),
      matching('Exercice 4', 4, x.listen[3], 8, track(3)),
      exercise('Exercice 5', 5, YESNO, x.listen[4], 5, track(4))
    ];
    var key = pages('web/corriges', x.key[0], x.key[1]);
    return {
      id: 'book-web-' + x.n, title: 'Épreuve blanche web ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Web mock exam ' + x.n + ' of the DELF A1 book, with the original recordings. Listening and reading are marked with the book’s answer key; writing and speaking use its marking guide.',
      sections: [
        {
          skill: 'listening', minutes: 25, points: 25,
          pages: pages(dir, 1, 3),
          instructions: 'Une piste par exercice. Chaque piste contient les consignes, les pauses et les deux écoutes du document : écoutez-la une fois, sans l’arrêter si possible.',
          parts: listen,
          keyPages: pages('web/transcriptions', 1, 1), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: 30, points: 25,
          pages: pages(dir, 4, 7),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: x.read.map(function (k, i) { return exercise('Exercice ' + (i + 1), 5, ABC, k, EX_READ[i]); }),
          keyPages: key, keyLabel: 'The book’s answer key'
        },
        {
          skill: 'writing', minutes: 30, points: 25, rubric: R.writingA1,
          pages: pages(dir, 8, 8),
          instructions: WRITING,
          tasks: writingTasks(),
          keyPages: key, keyLabel: 'The book’s marking guide'
        },
        {
          skill: 'speaking', minutes: 20, points: 25, rubric: R.speakingA1, prep: PREP,
          pages: pages(dir, 9, 9),
          instructions: 'L’épreuve orale dure 5 à 7 minutes, en trois parties. Regardez la page du livre, préparez-vous, puis enregistrez chaque partie.',
          tasks: speakingTasks(),
          keyPages: key, keyLabel: 'The book’s marking guide'
        }
      ]
    };
  }

  E.tracks.push({
    id: 'book-delf-a1-web', group: 'book', name: 'DELF A1 — web mock exams', level: 'A1',
    blurb: 'Two more DELF A1 mock exams from the book’s web pack, marked with the book’s answer key.',
    tests: WEB.map(webExam)
  });

  // ======================= DELF A1 and A2 tout public — four mock exams each, with answer key =======================
  // These books print the answer key at the back ("Transcriptions et corrigés"), so listening and reading
  // are marked automatically. One track per listening exercise (A1), or per document (A2).
  function upper(keys) { return keys.map(function (k) { return k.length === 1 ? k.toUpperCase() : k; }); }
  function pageList(dir, nums) { return nums.map(function (n) { return BASE + dir + '/p' + pad(n, 2) + '.jpg'; }); }
  function trackAudio(dir, list) {
    return list.map(function (t) { return { label: t[0], src: BASE + dir + '/piste-' + pad(t[1], 3) + '.m4a' }; });
  }

  var TP_A1 = [
    { n: 1, first: 64, transcript: [8, 9], key: [19], roleplay: [1, 3],
      listen: [['c', 'a', 'a', 'b'], ['a', 'c', 'b', 'b'], ['b', 'a', 'c', 'c'], ['2', '—', '—', '3', '1', '4'], ['Non', 'Oui', 'Oui', 'Oui', 'Non']],
      read: [['c', 'b', 'b', 'a', 'a'], ['c', 'a', 'a', 'a', 'b'], ['b', 'b', 'c', 'c', 'a'], ['b', 'a', 'a', 'c', 'c']] },
    { n: 2, first: 69, transcript: [9, 10], key: [19], roleplay: [1, 3],
      listen: [['b', 'c', 'a', 'a'], ['a', 'b', 'c', 'a'], ['b', 'c', 'b', 'b'], ['1', '3', '2', '—', '4', '—'], ['Oui', 'Oui', 'Oui', 'Non', 'Non']],
      read: [['b', 'a', 'a', 'a', 'a'], ['c', 'b', 'c', 'b', 'a'], ['a', 'b', 'b', 'b', 'c'], ['b', 'b', 'a', 'a', 'c']] },
    { n: 3, first: 74, transcript: [10, 10], key: [20], roleplay: [2, 3],
      listen: [['b', 'b', 'c', 'b'], ['b', 'c', 'a', 'b'], ['c', 'c', 'c', 'b'], ['—', '2', '—', '3', '4', '1'], ['Non', 'Oui', 'Oui', 'Non', 'Non']],
      read: [['b', 'b', 'c', 'a', 'b'], ['a', 'a', 'a', 'b', 'a'], ['c', 'a', 'b', 'a', 'b'], ['b', 'b', 'a', 'a', 'b']] },
    { n: 4, first: 79, transcript: [10, 11], key: [20], roleplay: [2, 3],
      listen: [['a', 'c', 'a', 'c'], ['c', 'c', 'a', 'c'], ['c', 'a', 'b', 'b'], ['2', '3', '—', '4', '—', '1'], ['Oui', 'Non', 'Oui', 'Non', 'Non']],
      read: [['b', 'a', 'b', 'c', 'b'], ['b', 'c', 'a', 'c', 'c'], ['c', 'c', 'b', 'b', 'c'], ['c', 'b', 'c', 'c', 'a']] }
  ];
  function tpA1Exam(x) {
    var dir = 'tp-a1/epreuve-' + x.n;
    function track(i) { return { audio: trackAudio(dir, [['Piste ' + (x.first + i), x.first + i]]), plays: 1 }; }
    var listen = [
      exercise('Exercice 1', 4, ABC, upper(x.listen[0]), 4, track(0)),
      exercise('Exercice 2', 4, ABC, upper(x.listen[1]), 4, track(1)),
      exercise('Exercice 3', 4, ABC, upper(x.listen[2]), 4, track(2)),
      matching('Exercice 4', 4, x.listen[3], 8, track(3)),
      exercise('Exercice 5', 5, YESNO, x.listen[4], 5, track(4))
    ];
    var key = pageList('tp-a1/corriges', x.key);
    return {
      id: 'book-tp-a1-' + x.n, title: 'Épreuve blanche ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Mock exam ' + x.n + ' from the DELF A1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.',
      sections: [
        {
          skill: 'listening', minutes: 25, points: 25,
          pages: pages(dir, 1, 3),
          instructions: 'Une piste par exercice. Chaque piste contient les consignes, les pauses et les deux écoutes du document : écoutez-la une fois, sans l’arrêter si possible.',
          parts: listen,
          keyPages: pages('tp-a1/transcriptions', x.transcript[0], x.transcript[1]), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: 30, points: 25,
          pages: pages(dir, 4, 8),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: x.read.map(function (k, i) { return exercise('Exercice ' + (i + 1), 5, ABC, upper(k), EX_READ[i]); }),
          keyPages: key, keyLabel: 'The book’s answer key'
        },
        {
          skill: 'writing', minutes: 30, points: 25, rubric: R.writingA1,
          pages: pages(dir, 9, 9),
          instructions: WRITING,
          tasks: writingTasks()
        },
        {
          skill: 'speaking', minutes: 20, points: 25, rubric: R.speakingA1, prep: PREP,
          pages: pages(dir, 10, 11),
          instructions: 'L’épreuve orale dure 5 à 7 minutes, en trois parties. Regardez les pages du livre, préparez-vous, puis enregistrez chaque partie.',
          tasks: speakingTasks(),
          keyPages: pageList('tp-a1/examinateur', x.roleplay), keyLabel: 'Role-play documents for your partner (the examiner’s prices and money)'
        }
      ]
    };
  }
  E.tracks.push({
    id: 'book-delf-a1-tp', group: 'book', name: 'DELF A1 tout public', level: 'A1',
    blurb: 'The four mock exams of the DELF A1 tout public book, marked with its answer key.',
    tests: TP_A1.map(tpA1Exam)
  });

  // A2 tout public: exercise 1 has one track per document, exercise 2 one track per pair of questions.
  var PEOPLE = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var TP_A2 = [
    { n: 1, first: 47, cePages: [5, 9], pe: [9, 10], po: [10, 11], transcript: [10, 11], key: [24, 25],
      co: [['c', 'b', 'b', 'a', 'c', 'a'], ['c', 'a', 'c', 'b', 'b', 'c'], ['c', 'b', 'c', 'a', 'b', 'c'], ['E', 'A', 'B', 'F']],
      ce: [['A', 'G', 'B', 'F', 'D', 'H'], ['a', 'c', 'c', 'c', 'b', 'a'], ['c', 'a', 'c', 'c', 'c', 'b'], ['Faux', 'c', 'b', 'b', 'a']] },
    { n: 2, first: 58, cePages: [5, 9], pe: [9, 10], po: [10, 11], transcript: [11, 12], key: [25, 26],
      co: [['a', 'b', 'a', 'b', 'c', 'c'], ['b', 'c', 'a', 'b', 'c', 'a'], ['a', 'b', 'a', 'b', 'c', 'b'], ['F', 'E', 'D', 'C']],
      ce: [['B', 'A', 'G', 'C', 'D', 'F'], ['c', 'c', 'a', 'b', 'a', 'c'], ['b', 'c', 'c', 'b', 'b', 'a'], ['c', 'c', 'a', 'b', 'Faux']] },
    { n: 3, first: 69, cePages: [5, 10], pe: [10, 11], po: [11, 12], transcript: [12, 13], key: [26, 26],
      co: [['a', 'c', 'a', 'b', 'c', 'b'], ['a', 'b', 'a', 'c', 'c', 'a'], ['b', 'c', 'a', 'c', 'c', 'b'], ['A', 'E', 'B', 'D']],
      ce: [['E', 'A', 'D', 'G', 'B', 'H'], ['b', 'c', 'c', 'a', 'a', 'c'], ['b', 'c', 'b', 'b', 'a', 'c'], ['a', 'Vrai', 'a', 'b', 'a']] },
    { n: 4, first: 80, cePages: [5, 10], pe: [10, 11], po: [12, 13], transcript: [13, 14], key: [26, 27],
      co: [['a', 'c', 'c', 'b', 'a', 'a'], ['c', 'a', 'c', 'b', 'a', 'c'], ['c', 'b', 'b', 'a', 'c', 'c'], ['D', 'F', 'B', 'E']],
      ce: [['B', 'E', 'H', 'C', 'A', 'F'], ['c', 'c', 'a', 'b', 'c', 'a'], ['b', 'a', 'c', 'a', 'c', 'c'], ['Vrai', 'b', 'b', 'a', 'a']] }
  ];
  // A sheet whose questions each carry their own key and choices (true/false items sit among a/b/c ones).
  function keyedSheet(title, labels, keys, optionsFor, pts, extra, instructions) {
    var part = { title: title, sheet: true, instructions: instructions, questions: labels.map(function (l, i) {
      var options = optionsFor(keys[i]);
      return { q: l, options: options, answer: options.indexOf(keys[i]), points: pts / labels.length };
    }) };
    for (var k in extra) part[k] = extra[k];
    return part;
  }
  function abcOrTrue(k) { return (k === 'Vrai' || k === 'Faux') ? ['Vrai', 'Faux'] : ABC; }
  function questions(n) { var out = []; for (var i = 1; i <= n; i++) out.push('Question ' + i); return out; }
  function tpA2Exam(x) {
    var dir = 'tp-a2/epreuve-' + x.n, t = x.first;
    var ex1 = trackAudio(dir, [0, 1, 2, 3, 4, 5].map(function (i) { return ['Document ' + (i + 1) + ' — piste ' + (t + i), t + i]; }));
    var ex2 = trackAudio(dir, [0, 1, 2].map(function (i) { return ['Questions ' + (2 * i + 1) + '–' + (2 * i + 2) + ' — piste ' + (t + 6 + i), t + 6 + i]; }));
    var listen = [
      exercise('Exercice 1', 6, ABC, upper(x.co[0]), 6, { audio: ex1, plays: 1 }),
      exercise('Exercice 2', 6, ABC, upper(x.co[1]), 6, { audio: ex2, plays: 1 }),
      exercise('Exercice 3', 6, ABC, upper(x.co[2]), 6, { audio: trackAudio(dir, [['Piste ' + (t + 9), t + 9]]), plays: 1 }),
      keyedSheet('Exercice 4', ['Dialogue 1', 'Dialogue 2', 'Dialogue 3', 'Dialogue 4'], x.co[3], function () { return IMAGES; }, 7,
        { audio: trackAudio(dir, [['Piste ' + (t + 10), t + 10]]), plays: 1 }, 'Pour chaque dialogue, choisissez la situation (A à F). Deux situations ne servent pas.')
    ];
    var read = [
      keyedSheet('Exercice 1', ['Document 1', 'Document 2', 'Document 3', 'Document 4', 'Document 5', 'Document 6'], x.ce[0], function () { return PEOPLE; }, 6, {},
        'Pour chaque document, choisissez la personne (A à H). Deux personnes ne trouvent pas de document.'),
      exercise('Exercice 2', 6, ABC, upper(x.ce[1]), 6),
      exercise('Exercice 3', 6, ABC, upper(x.ce[2]), 6),
      keyedSheet('Exercice 4', questions(5), upper(x.ce[3]), abcOrTrue, 7, {})
    ];
    var key = pages('tp-a2/corriges', x.key[0], x.key[1]);
    return {
      id: 'book-tp-a2-' + x.n, title: 'Épreuve blanche ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Mock exam ' + x.n + ' from the DELF A2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.',
      sections: [
        {
          skill: 'listening', minutes: 30, points: 25,
          pages: pages(dir, 1, 4),
          instructions: 'Exercice 1 : une piste par document. Exercice 2 : une piste pour chaque paire de questions. Exercices 3 et 4 : une piste chacun. Chaque piste contient les consignes, les pauses et les deux écoutes : écoutez-la une fois.',
          parts: listen,
          keyPages: pages('tp-a2/transcriptions', x.transcript[0], x.transcript[1]), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: 30, points: 25,
          pages: pages(dir, x.cePages[0], x.cePages[1]),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: read,
          keyPages: key, keyLabel: 'The book’s answer key'
        },
        {
          skill: 'writing', minutes: 45, points: 25, rubric: A2.writingRubric,
          pages: pages(dir, x.pe[0], x.pe[1]),
          instructions: WRITING,
          tasks: A2.writingTasks
        },
        {
          skill: 'speaking', minutes: 25, points: 25, rubric: A2.speakingRubric, prep: A2.prep,
          pages: pages(dir, x.po[0], x.po[1]),
          instructions: A2.speakingIntro,
          tasks: A2.speakingTasks
        }
      ]
    };
  }
  E.tracks.push({
    id: 'book-delf-a2-tp', group: 'book', name: 'DELF A2 tout public', level: 'A2',
    blurb: 'The four mock exams of the DELF A2 tout public book, marked with its answer key.',
    tests: TP_A2.map(tpA2Exam)
  });

  // ======================= DELF B2 junior/scolaire — the book's four mock exams =======================
  var B2 = {
    id: 'b2', book: 'DELF B2 junior/scolaire', minutes: [30, 60, 60, 20],
    listenPoints: [9, 9, 7], readPoints: [9, 9, 7],
    listening: function () {
      return [exercise('Exercice 1', 7, ABC), exercise('Exercice 2', 7, ABC), exercise('Exercice 3', 6, ABC)];
    },
    reading: function () {
      var ex3 = exercise('Exercice 3', 6, ABC);
      ex3.instructions = 'a, b, c : les trois personnes du forum, dans l’ordre de la page.';
      return [exercise('Exercice 1', 7, ABC), exercise('Exercice 2', 7, ABC), ex3];
    },
    writingRubric: [
      { label: 'Did what the task asks (type of text, reader, 250 words)', max: 5 },
      { label: 'Argues clearly, with examples, and convinces the reader', max: 5 },
      { label: 'Well organised, with precise linking words', max: 5 },
      { label: 'Vocabulary: range, precision and accuracy', max: 5 },
      { label: 'Grammar: range and accuracy of complex structures', max: 5 }
    ],
    writingTasks: [
      { title: 'Production écrite — Argumenter', prompt: 'Écrivez le texte demandé sur la page du livre (250 mots minimum) : présentez votre position et défendez-la avec des arguments et des exemples.', minWords: 250 }
    ],
    speakingRubric: [
      { label: 'Monologue: identified the issue and defended a clear opinion', max: 5 },
      { label: 'Debate: defended my point of view and reacted to the examiner', max: 5 },
      { label: 'Organised speech with linking words', max: 5 },
      { label: 'Vocabulary and grammar', max: 5 },
      { label: 'Pronunciation and fluency', max: 5 }
    ],
    prep: 'Choisissez un des deux sujets de la page du livre. Vous avez 30 minutes de préparation.',
    speakingIntro: 'L’épreuve orale dure environ 20 minutes, en deux parties qui s’enchaînent. Lisez les sujets de la page du livre, préparez-vous, puis enregistrez chaque partie.',
    speakingTasks: [
      { title: 'Partie 1 — Monologue suivi', prompt: 'Présentez le problème soulevé par le document choisi, puis donnez votre opinion de manière claire et argumentée (5 à 7 minutes).', seconds: 420 },
      { title: 'Partie 2 — Exercice en interaction', prompt: 'Défendez votre point de vue au cours d’un débat avec l’examinateur (10 à 13 minutes).', seconds: 780 }
    ]
  };
  E.tracks.push({
    id: 'book-delf-b2-junior', group: 'book', name: 'DELF B2 junior/scolaire', level: 'B2',
    blurb: 'The book’s four B2 mock exams with their original recordings.',
    tests: [
      { n: 1, tracks: [50, 51, 52], listen: [1, 3], read: [4, 9], write: [9, 9], speak: [10, 10], transcript: [22, 23] },
      { n: 2, tracks: [53, 54, 55], listen: [1, 3], read: [4, 9], write: [9, 9], speak: [10, 10], transcript: [24, 25] },
      { n: 3, tracks: [56], listen: [1, 3], read: [4, 9], write: [9, 9], speak: [10, 10], transcript: [26, 27] },
      { n: 4, tracks: [57], listen: [1, 3], read: [4, 9], write: [9, 9], speak: [10, 10], transcript: [28, 30] }
    ].map(function (x) { return levelExam(B2, x); })
  });

  // ======================= DELF B1 and B2 tout public — four mock exams each, with answer key =======================
  // One track per listening exercise. The books print each question's points (1 or 1.5), so every key letter
  // comes with its own points. keys: 'a', 'b', 'c', 'Vrai', 'Faux', 'Oui' or 'Non'.
  function weighted(title, keys, pts, extra, names) {
    var part = { title: title, sheet: true, questions: keys.map(function (k, i) {
      var options = abcOrTrue(k), key = k;
      if (k.length === 1) { options = names || ABC; key = options['abc'.indexOf(k)]; }
      return { q: 'Question ' + (i + 1), options: options, answer: options.indexOf(key), points: pts[i] };
    }) };
    for (var e in extra) part[e] = extra[e];
    return part;
  }
  function letters(s) {
    return s.split(' ').map(function (k) { return k === 'V' ? 'Vrai' : k === 'F' ? 'Faux' : k; });
  }
  function tpListening(dir, x) {
    return x.co.map(function (c, i) {
      var t = x.first + i;
      return weighted('Exercice ' + (i + 1), letters(c[0]), c[1], { audio: trackAudio(dir, [['Piste ' + t, t]]), plays: 1 });
    });
  }
  // B1 reading, exercise 1: four adverts, four criteria, Oui or Non (half a point each).
  function advertGrid(criteria, rows) {
    var qs = [];
    rows.forEach(function (row, a) {
      row.split('').forEach(function (k, c) {
        qs.push({ q: 'Annonce ' + (a + 1) + ' · ' + criteria[c], options: YESNO, answer: k === 'O' ? 0 : 1, points: 0.5 });
      });
    });
    return { title: 'Exercice 1', sheet: true, instructions: 'Pour chaque annonce, cochez OUI si elle correspond au critère ou NON si elle ne correspond pas.', questions: qs };
  }

  var TP_B1 = [
    { n: 1, first: 37, transcript: [15, 16], key: 36,
      co: [['a b a c b b', [1, 1, 1, 1.5, 1.5, 1]], ['a c a b c c c', [1, 1.5, 1.5, 1, 1.5, 1, 1.5]], ['a a b a a c a', [1, 1.5, 1, 1, 1.5, 1.5, 1.5]]],
      criteria: ['Repas collectif', 'Réalisation pratique', 'Activité d’apprentissage', 'Personnes peu sportives'], grid: ['ONOO', 'NONN', 'OOOO', 'ONNO'],
      ce: [['V b a F V b c', [1, 1, 1.5, 1, 1, 1, 1.5]], ['F c F b a c F', [1, 1.5, 1, 1.5, 1.5, 1.5, 1]]] },
    { n: 2, first: 40, transcript: [16, 17], key: 36,
      co: [['c a c b b a', [1, 1, 1, 1.5, 1.5, 1]], ['a a b b c a c', [1.5, 1, 1.5, 1, 1, 1.5, 1.5]], ['b b a c a c b', [1.5, 1, 1, 1, 1.5, 1.5, 1.5]]],
      criteria: ['Après 18 heures', 'Activité collective', 'Sans achat de matériel', 'Fait travailler tout le corps'], grid: ['OOOO', 'NONO', 'ONNO', 'OONN'],
      ce: [['c c a V F c V', [1, 1.5, 1, 1, 1, 1.5, 1]], ['c V a V b F a', [1.5, 1, 1.5, 1, 1.5, 1, 1.5]]] },
    { n: 3, first: 43, transcript: [18, 19], key: 37,
      co: [['a a c c c b', [1.5, 1, 1, 1, 1, 1.5]], ['b b c a a b b', [1, 1, 1.5, 1.5, 1.5, 1.5, 1]], ['c c a b a a c', [1, 1, 1.5, 1, 1.5, 1.5, 1.5]]],
      criteria: ['Maintenant', 'À l’accueil', 'Du lundi au vendredi', 'Transport en commun proche'], grid: ['OONO', 'NONN', 'NOOO', 'ONNN'],
      ce: [['b V F b F c c', [1, 1, 1, 1, 1, 1.5, 1.5]], ['c V a c V F a', [1.5, 1, 1.5, 1.5, 1, 1, 1.5]]] },
    { n: 4, first: 46, transcript: [19, 20], key: 37,
      co: [['c a b c a a', [1, 1, 1.5, 1.5, 1, 1]], ['c a c c a c b', [1, 1.5, 1, 1, 1.5, 1.5, 1.5]], ['b b c a a a c', [1, 1.5, 1.5, 1, 1, 1.5, 1.5]]],
      criteria: ['Sans inscription', 'Douches sur place', 'Ouvert sept jours sur sept', 'Parking voitures gratuit'], grid: ['OOON', 'OOON', 'NNNO', 'NONO'],
      ce: [['V V c b a a V', [1, 1, 1, 1.5, 1, 1.5, 1]], ['F V c c c c V', [1, 1, 1.5, 1.5, 1.5, 1.5, 1]]] }
  ];
  var TP_B2 = [
    { n: 1, first: 50, transcript: [24, 26], names: ['Lily', 'Nadia', 'Clément'],
      co: [['c a c b b c b', [1.5, 1, 1, 1, 1.5, 1.5, 1.5]], ['c b a b a b b', [1, 1, 1, 1.5, 1.5, 1.5, 1.5]], ['a a c b a b', [1, 1.5, 1, 1, 1.5, 1]]],
      ce: [['a b c b b a a', [1, 1, 1.5, 1.5, 1.5, 1.5, 1]], ['c c a a b c c', [1, 1.5, 1, 1.5, 1, 1.5, 1.5]], ['b a a c b c', [1, 1, 1, 1.5, 1, 1.5]]] },
    { n: 2, first: 53, transcript: [26, 28], names: ['Adam', 'Jérémy', 'Soumaya'],
      co: [['b b a c c b c', [1, 1, 1, 1.5, 1.5, 1.5, 1.5]], ['a c c a b a a', [1, 1.5, 1, 1, 1.5, 1.5, 1.5]], ['b c b a b a', [1, 1, 1.5, 1, 1.5, 1]]],
      ce: [['c c b a b a b', [1, 1.5, 1, 1.5, 1, 1.5, 1.5]], ['a b a c b c c', [1, 1, 1.5, 1.5, 1.5, 1.5, 1]], ['b c a b a c', [1.5, 1, 1.5, 1, 1, 1]]] },
    { n: 3, first: 56, transcript: [29, 31], names: ['Klara', 'Yannick', 'Agostino'],
      co: [['c b a b a a b', [1, 1, 1.5, 1.5, 1, 1.5, 1.5]], ['a b a c c a a', [1, 1, 1.5, 1.5, 1, 1.5, 1.5]], ['a b c a a c', [1.5, 1, 1, 1.5, 1, 1]]],
      ce: [['c b a b a c b', [1, 1.5, 1, 1.5, 1, 1.5, 1.5]], ['c b c c a b c', [1, 1.5, 1, 1.5, 1.5, 1, 1.5]], ['c b a a c b', [1, 1.5, 1, 1, 1.5, 1]]] },
    { n: 4, first: 59, transcript: [31, 34], names: ['Léo', 'Asmaa', 'Émeline'],
      co: [['b b a c c b c', [1, 1.5, 1.5, 1, 1, 1.5, 1.5]], ['b c b a c a a', [1, 1.5, 1, 1, 1.5, 1.5, 1.5]], ['b a b c a a', [1, 1.5, 1, 1, 1.5, 1]]],
      ce: [['b c a b a a c', [1.5, 1, 1.5, 1, 1.5, 1, 1.5]], ['c b c a c c a', [1, 1.5, 1, 1.5, 1, 1.5, 1.5]], ['b a b c a c', [1, 1, 1.5, 1, 1, 1.5]]] }
  ];
  function tpUpperExam(id, level, L, minutes, x, reading, key, speak, tasks) {
    var root = 'tp-' + id, dir = root + '/epreuve-' + x.n;
    return {
      id: 'book-tp-' + id + '-' + x.n, title: 'Épreuve blanche ' + x.n, kind: 'mock', scoring: 'delf',
      intro: 'Mock exam ' + x.n + ' from the DELF ' + level + ' tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.',
      sections: [
        {
          skill: 'listening', minutes: minutes[0], points: 25,
          pages: pages(dir, 1, 3),
          instructions: 'Une piste par exercice. Chaque piste contient les consignes, les pauses et les écoutes : écoutez-la une fois, sans l’arrêter si possible.',
          parts: tpListening(dir, x),
          keyPages: pages(root + '/transcriptions', x.transcript[0], x.transcript[1]), keyLabel: 'Transcript of the recordings'
        },
        {
          skill: 'reading', minutes: minutes[1], points: 25,
          pages: pages(dir, 4, 9),
          instructions: 'Lisez les documents des pages du livre et répondez aux questions sur la feuille de réponses.',
          parts: reading,
          keyPages: pageList(root + '/corriges', [key]), keyLabel: 'The book’s answer key'
        },
        {
          skill: 'writing', minutes: minutes[2], points: 25, rubric: L.writingRubric,
          pages: pages(dir, 9, 9),
          instructions: WRITING,
          tasks: tasks
        },
        {
          skill: 'speaking', minutes: minutes[3], points: 25, rubric: L.speakingRubric, prep: L.prep,
          pages: pages(dir, speak[0], speak[1]),
          instructions: L.speakingIntro,
          tasks: L.speakingTasks
        }
      ]
    };
  }
  E.tracks.push({
    id: 'book-delf-b1-tp', group: 'book', name: 'DELF B1 tout public', level: 'B1',
    blurb: 'The four mock exams of the DELF B1 tout public book, marked with its answer key.',
    tests: TP_B1.map(function (x) {
      var reading = [advertGrid(x.criteria, x.grid)].concat(x.ce.map(function (c, i) { return weighted('Exercice ' + (i + 2), letters(c[0]), c[1]); }));
      return tpUpperExam('b1', 'B1', B1, B1.minutes, x, reading, x.key, [10, 11], [
        { title: 'Production écrite', prompt: 'Écrivez le texte demandé sur la page du livre (160 mots minimum).', minWords: 160 }
      ]);
    })
  });
  E.tracks.push({
    id: 'book-delf-b2-tp', group: 'book', name: 'DELF B2 tout public', level: 'B2',
    blurb: 'The four mock exams of the DELF B2 tout public book, marked with its answer key.',
    tests: TP_B2.map(function (x) {
      var reading = x.ce.map(function (c, i) {
        return i < 2 ? weighted('Exercice ' + (i + 1), letters(c[0]), c[1])
          : weighted('Exercice 3', letters(c[0]), c[1], { instructions: 'Pour chaque affirmation, choisissez la personne du forum.' }, x.names);
      });
      // 35 minutes of listening: the three recordings alone last up to 30.
      return tpUpperExam('b2', 'B2', B2, [35, 60, 60, 20], x, reading, 46, [10, 10], B2.writingTasks);
    })
  });

  // Book tracks in level order: A1 (junior, web pack, tout public), A2, B1, B2.
  var ORDER = ['book-delf-a1-junior', 'book-delf-a1-web', 'book-delf-a1-tp', 'book-delf-a2-junior', 'book-delf-a2-tp', 'book-delf-b1-junior', 'book-delf-b1-tp', 'book-delf-b2-junior', 'book-delf-b2-tp'];
  E.tracks.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
})();
