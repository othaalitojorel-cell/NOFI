/* NOFI Practice Exams — shared pieces for the content files.
 *
 * Each content-*.js file adds tracks to window.NOFI_EXAMS.tracks. A track is
 * one exam or course (DELF A1, NOFI A2…); it holds tests; each test has four
 * sections, one per skill: listening, reading, writing, speaking.
 *
 * Listening / reading:  parts[] → { title, instructions, script[] or text, questions[] }
 *   a question is Q('Question ?', ['option A', 'option B', 'option C'], indexOfRightAnswer, 'why (optional)')
 *   a script line is { s: 'speaker', t: 'what they say' }  (s: 'N' = narrator, not shown)
 * Writing / speaking:   tasks[] → { title, prompt, minWords | seconds, model } + a rubric
 *   (students score themselves with the rubric; the score is scaled to the section's points).
 * minutes = the section timer. points = what the section is worth (25 for DELF).
 * scoring: 'delf' (50/100 and 5/25 per skill), 'nofi' (60 %), 'percent' (TCF/TEF practice).
 *
 * Rubric labels are English UI text: add their French to site/assets/i18n.js.
 */
(function () {
  'use strict';
  window.NOFI_EXAMS = window.NOFI_EXAMS || { tracks: [] };

  window.NOFI_EXAMS.Q = function (q, options, answer, why) {
    return { q: q, options: options, answer: answer, why: why };
  };

  window.NOFI_EXAMS.rubrics = {
    writingA1: [
      { label: 'Did what the task asks (topic, reader, length)', max: 5 },
      { label: 'Gives the information asked for, clearly', max: 5 },
      { label: 'Vocabulary: right words for the situation', max: 5 },
      { label: 'Grammar: simple sentences, verbs in the present', max: 5 },
      { label: 'Spelling, punctuation, greeting and closing', max: 5 }
    ],
    writingA2: [
      { label: 'Did what the task asks (topic, reader, length)', max: 5 },
      { label: 'Tells events or describes clearly, in a logical order', max: 5 },
      { label: 'Vocabulary: varied and suited to the topic', max: 5 },
      { label: 'Grammar: present, passé composé, futur proche', max: 5 },
      { label: 'Linking words, spelling and punctuation', max: 5 }
    ],
    writingCanada: [
      { label: 'Did what each task asks (type of text, reader, length)', max: 5 },
      { label: 'Ideas are clear, developed and well organised', max: 5 },
      { label: 'Vocabulary: range and precision', max: 5 },
      { label: 'Grammar: range and accuracy of structures', max: 5 },
      { label: 'Linking words, spelling and punctuation', max: 5 }
    ],
    speakingA1: [
      { label: 'Introduced myself and answered the questions', max: 5 },
      { label: 'Asked questions correctly', max: 5 },
      { label: 'Handled the role-play (greet, ask, pay, thank)', max: 5 },
      { label: 'Vocabulary and grammar', max: 5 },
      { label: 'Pronunciation: easy to understand', max: 5 }
    ],
    speakingA2: [
      { label: 'Talked about myself, my habits and my tastes', max: 5 },
      { label: 'Described or told something in simple linked sentences', max: 5 },
      { label: 'Handled the role-play and kept the conversation going', max: 5 },
      { label: 'Vocabulary and grammar', max: 5 },
      { label: 'Pronunciation and fluency', max: 5 }
    ],
    speakingCanada: [
      { label: 'Did what each task asks', max: 5 },
      { label: 'Ideas are developed, with examples', max: 5 },
      { label: 'Interaction: asked questions, reacted, kept it going', max: 5 },
      { label: 'Vocabulary and grammar: range and accuracy', max: 5 },
      { label: 'Pronunciation and fluency', max: 5 }
    ],
    // NOFI assignments: one short task, so a shorter rubric.
    writingShort: [
      { label: 'Did what the task asks (topic, length)', max: 4 },
      { label: 'Vocabulary from this unit', max: 4 },
      { label: 'Grammar from this unit', max: 4 },
      { label: 'Spelling and punctuation', max: 3 }
    ],
    speakingShort: [
      { label: 'Did what the task asks and spoke for the whole time', max: 4 },
      { label: 'Vocabulary from this unit', max: 4 },
      { label: 'Grammar from this unit', max: 4 },
      { label: 'Pronunciation: easy to understand', max: 3 }
    ]
  };
})();
