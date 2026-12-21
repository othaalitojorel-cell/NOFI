/* NOFI Practice Exams — NOFI A1 and A2 course work: three unit assignments and a final exam per level.
 * Assignments are short (about 40 minutes); the final exam covers the whole level (about 1 h 20).
 * Every test has the four skills, each out of 25. The NOFI pass mark is 60 % (see NOFI_PASS in exam-app.js). */
(function () {
  'use strict';
  var E = window.NOFI_EXAMS, Q = E.Q, R = E.rubrics;

  // Builds a unit assignment from its four parts.
  function assignment(id, title, intro, listening, reading, writing, speaking, rate) {
    return {
      id: id, title: title, kind: 'assignment', scoring: 'nofi', intro: intro,
      sections: [
        { skill: 'listening', minutes: 8, points: 25, rate: rate, instructions: 'Écoutez le document (deux fois maximum) et répondez aux questions.', parts: [listening] },
        { skill: 'reading', minutes: 10, points: 25, instructions: 'Lisez le document et répondez aux questions.', parts: [reading] },
        { skill: 'writing', minutes: 15, points: 25, rubric: R.writingShort, instructions: 'Écrivez votre texte dans la boîte.', tasks: [writing] },
        { skill: 'speaking', minutes: 5, points: 25, rubric: R.speakingShort, instructions: 'Lisez le sujet, préparez-vous une minute, puis enregistrez votre réponse.', tasks: [speaking] }
      ]
    };
  }

  // ======================= NOFI A1 =======================
  E.tracks.push({
    id: 'nofi-a1', group: 'nofi', name: 'NOFI A1', level: 'A1',
    blurb: 'Discovery: greetings, family, home and daily life. Three unit assignments and the end-of-level exam.',
    tests: [
      assignment('nofi-a1-u1', 'Assignment 1 — Bonjour ! Se présenter',
        'Unit 1: greetings, introducing yourself, numbers, countries and nationalities. About 40 minutes.',
        {
          title: 'Au cours de français',
          script: [
            { s: 'Professeure', t: 'Bonjour ! Je m’appelle Nathalie. Je suis votre professeure. Et vous, comment vous appelez-vous ?' },
            { s: 'Étudiant', t: 'Bonjour madame. Je m’appelle Ahmed. Je suis syrien. J’ai vingt-quatre ans.' },
            { s: 'Professeure', t: 'Bienvenue Ahmed ! Vous habitez à Sudbury ?' },
            { s: 'Étudiant', t: 'Oui, j’habite à Sudbury avec mon frère. Je suis cuisinier.' }
          ],
          questions: [
            Q('Quelle est la nationalité d’Ahmed ?', ['Libanais', 'Syrien', 'Marocain'], 1),
            Q('Quel âge a Ahmed ?', ['14 ans', '24 ans', '34 ans'], 1),
            Q('Quelle est la profession d’Ahmed ?', ['Professeur', 'Étudiant en médecine', 'Cuisinier'], 2)
          ]
        },
        {
          title: 'Une fiche de présentation', doc: 'Fiche',
          text: 'Prénom : Lucia\nNom : Fernández\nNationalité : mexicaine\nÂge : 31 ans\nVille : Timmins\nLangues : espagnol, anglais, un peu de français\nProfession : infirmière\nJ’aime : la musique et la natation',
          questions: [
            Q('Lucia est…', ['espagnole', 'mexicaine', 'canadienne'], 1),
            Q('Lucia habite à…', ['Timmins', 'Sudbury', 'Mexico'], 0),
            Q('Quelle langue Lucia parle-t-elle un peu ?', ['L’espagnol', 'L’anglais', 'Le français'], 2),
            Q('Qu’est-ce que Lucia aime ?', ['Le cinéma', 'La natation', 'La cuisine'], 1)
          ]
        },
        {
          title: 'Se présenter (30 à 50 mots)', minWords: 30,
          prompt: 'Vous écrivez un message au groupe de votre cours de français pour vous présenter : votre nom, votre âge, votre pays, votre ville, votre profession, les langues que vous parlez et ce que vous aimez.',
          model: 'Bonjour à tous !\n\nJe m’appelle Chen Wei. J’ai vingt-neuf ans et je suis chinois. J’habite à Sault-Sainte-Marie. Je suis ingénieur. Je parle chinois et anglais, et j’apprends le français. J’aime le basketball et la cuisine. À bientôt !'
        },
        {
          title: 'Présentez-vous (1 minute)', seconds: 60,
          prompt: 'Présentez-vous à la classe : nom, âge, pays, ville, profession, langues, loisirs.',
          hints: ['Je m’appelle…', 'J’ai … ans.', 'Je suis …', 'J’habite à…', 'Je parle…', 'J’aime…'],
          model: 'Bonjour ! Je m’appelle Grace. J’ai trente-cinq ans. Je suis nigériane. J’habite à North Bay. Je suis comptable. Je parle anglais et yoruba, et un peu français. J’aime lire et marcher dans la forêt. Merci !'
        }, 0.85),

      assignment('nofi-a1-u2', 'Assignment 2 — Ma famille et ma maison',
        'Unit 2: family members, possessive adjectives, describing your home, il y a. About 40 minutes.',
        {
          title: 'La famille de Marie',
          script: [{ s: 'Marie', t: 'Voici ma famille. Mon mari s’appelle Pierre. Nous avons trois enfants : deux garçons et une fille. Notre fille, Zoé, a dix ans. Nous habitons dans une maison avec un grand jardin. Il y a quatre chambres. Nous avons aussi un chien, Biscuit.' }],
          questions: [
            Q('Combien d’enfants Marie a-t-elle ?', ['Deux', 'Trois', 'Quatre'], 1),
            Q('Comment s’appelle la fille de Marie ?', ['Zoé', 'Chloé', 'Léa'], 0),
            Q('Combien de chambres y a-t-il dans la maison ?', ['Deux', 'Trois', 'Quatre'], 2)
          ]
        },
        {
          title: 'Une annonce de location', doc: 'Annonce',
          heading: 'Appartement à louer — Sudbury',
          text: 'Bel appartement au 2e étage. Deux chambres, un salon, une cuisine et une salle de bain. Il y a un balcon. L’appartement est près de l’école et du supermarché. Loyer : 1 300 $ par mois. Pas d’animaux. Téléphone : 705 555-0199.',
          questions: [
            Q('Combien de chambres y a-t-il ?', ['Une', 'Deux', 'Trois'], 1),
            Q('L’appartement a…', ['un jardin', 'un balcon', 'un garage'], 1),
            Q('L’appartement est près…', ['de l’hôpital', 'de l’école', 'du lac'], 1),
            Q('Est-ce qu’on peut avoir un chat ?', ['Oui', 'Non', 'On ne sait pas'], 1)
          ]
        },
        {
          title: 'Ma maison (30 à 50 mots)', minWords: 30,
          prompt: 'Décrivez votre maison ou votre appartement à un ami : combien de pièces il y a, comment elles sont, avec qui vous habitez. Écrivez 30 à 50 mots.',
          model: 'Salut Tom !\n\nJ’habite dans un petit appartement au centre-ville. Il y a une chambre, un salon, une cuisine et une salle de bain. Le salon est grand et clair. J’habite avec ma femme et notre bébé. Nous avons un chat noir. Viens nous voir !\n\nMaya'
        },
        {
          title: 'Ma famille (1 minute)', seconds: 60,
          prompt: 'Présentez votre famille : qui sont les personnes, leur nom, leur âge, leur travail, où elles habitent.',
          hints: ['Mon père / ma mère…', 'J’ai un frère / une sœur…', 'Il s’appelle…', 'Elle a … ans.', 'Ils habitent à…'],
          model: 'Dans ma famille, nous sommes cinq. Mon père s’appelle Joseph, il a soixante ans, il est chauffeur de taxi. Ma mère s’appelle Rose, elle est infirmière. J’ai un frère et une sœur. Mon frère a vingt ans, il est étudiant. Ma sœur est mariée, elle habite à Ottawa. Mes parents habitent en Haïti.'
        }, 0.85),

      assignment('nofi-a1-u3', 'Assignment 3 — Ma journée',
        'Unit 3: telling the time, daily routine and reflexive verbs, food and meals. About 40 minutes.',
        {
          title: 'La journée de Sam',
          script: [{ s: 'Sam', t: 'Je me lève à six heures. Je prends une douche et je bois un café. Je pars au travail à sept heures en bus. À midi, je mange une soupe avec mes collègues. Je rentre à la maison à dix-sept heures. Le soir, je regarde la télé et je me couche à vingt-deux heures.' }],
          questions: [
            Q('Sam se lève à quelle heure ?', ['À 6 h', 'À 7 h', 'À 8 h'], 0),
            Q('Comment Sam va-t-il au travail ?', ['En voiture', 'En bus', 'À pied'], 1),
            Q('Qu’est-ce que Sam mange à midi ?', ['Une salade', 'Un sandwich', 'Une soupe'], 2)
          ]
        },
        {
          title: 'Le menu du jour', doc: 'Menu',
          heading: 'Café du Nord — Menu du midi (15 $)',
          text: 'Entrée : soupe aux légumes ou salade verte\nPlat : poulet et riz ou pâtes aux champignons\nDessert : tarte au sucre ou fruits\nBoisson : café, thé ou jus d’orange\n\nOuvert du lundi au vendredi, de 11 h à 14 h.',
          questions: [
            Q('Le menu du midi coûte…', ['5 $', '15 $', '50 $'], 1),
            Q('Quel plat est sans viande ?', ['Le poulet et riz', 'Les pâtes aux champignons', 'La soupe au bœuf'], 1),
            Q('Quel dessert y a-t-il ?', ['Une tarte au sucre', 'Un gâteau au chocolat', 'Une crème glacée'], 0),
            Q('Le café est ouvert le samedi ?', ['Oui, de 11 h à 14 h', 'Non', 'Oui, le soir'], 1)
          ]
        },
        {
          title: 'Ma journée (30 à 50 mots)', minWords: 30,
          prompt: 'Racontez une journée normale pour vous : à quelle heure vous vous levez, ce que vous mangez, ce que vous faites le matin, l’après-midi et le soir. Écrivez 30 à 50 mots.',
          model: 'Je me lève à sept heures. Je mange des céréales et je bois un thé. Le matin, je vais au cours de français. L’après-midi, je travaille dans un magasin. Le soir, je prépare le souper avec mon mari. Je me couche à vingt-trois heures.'
        },
        {
          title: 'Au restaurant (1 minute)', seconds: 60,
          prompt: 'Vous êtes au Café du Nord. Commandez votre repas du midi : une entrée, un plat, un dessert et une boisson. Demandez le prix et dites merci.',
          hints: ['Bonjour…', 'Je voudrais…', 'Comme boisson…', 'C’est combien ?', 'Merci, au revoir.'],
          model: 'Bonjour madame ! Je voudrais le menu du midi, s’il vous plaît. Comme entrée, la soupe aux légumes. Ensuite, le poulet et riz. Comme dessert, la tarte au sucre. Et comme boisson, un jus d’orange. C’est combien ? Quinze dollars ? Voilà. Merci, bonne journée !'
        }, 0.85),

      // ---------- NOFI A1 final exam ----------
      {
        id: 'nofi-a1-exam', title: 'NOFI A1 — Final exam', kind: 'exam', scoring: 'nofi',
        intro: 'The end-of-level exam for NOFI A1. It covers units 1 to 3 and all four skills, each out of 25. You pass with 60 out of 100.',
        sections: [
          {
            skill: 'listening', minutes: 15, points: 25, rate: 0.85,
            instructions: 'Écoutez les trois documents (deux fois maximum) et répondez aux questions.',
            parts: [
              {
                title: 'Document 1 — Un message',
                script: [{ s: 'Julien', t: 'Salut Amélie, c’est Julien. Demain, on va au cinéma ? Le film commence à vingt heures. On se retrouve devant le cinéma à dix-neuf heures quarante-cinq. Appelle-moi !' }],
                questions: [
                  Q('Julien propose d’aller…', ['au restaurant', 'au cinéma', 'au parc'], 1),
                  Q('Ils se retrouvent à quelle heure ?', ['19 h 15', '19 h 45', '20 h'], 1)
                ]
              },
              {
                title: 'Document 2 — Au magasin',
                script: [
                  { s: 'Vendeur', t: 'Bonjour madame, je peux vous aider ?' },
                  { s: 'Cliente', t: 'Oui, je cherche un manteau chaud pour l’hiver. Taille moyenne.' },
                  { s: 'Vendeur', t: 'Ce manteau noir est à cent cinquante dollars.' },
                  { s: 'Cliente', t: 'C’est cher… Vous avez un autre modèle ?' },
                  { s: 'Vendeur', t: 'Oui, ce manteau bleu est à quatre-vingt-dix dollars.' },
                  { s: 'Cliente', t: 'Parfait, je le prends.' }
                ],
                questions: [
                  Q('Que cherche la cliente ?', ['Des bottes', 'Un manteau', 'Une tuque'], 1),
                  Q('Combien coûte le manteau qu’elle achète ?', ['90 $', '150 $', '190 $'], 0)
                ]
              },
              {
                title: 'Document 3 — Une présentation',
                script: [{ s: 'Yuki', t: 'Bonjour, je m’appelle Yuki. Je suis japonaise et j’habite à Thunder Bay depuis un an. Je travaille dans une banque. J’ai un fils de huit ans. Le samedi, nous faisons du patin.' }],
                questions: [
                  Q('Yuki travaille…', ['dans une école', 'dans une banque', 'dans un hôpital'], 1),
                  Q('Que fait Yuki le samedi ?', ['Du patin', 'Du ski', 'De la natation'], 0)
                ]
              }
            ]
          },
          {
            skill: 'reading', minutes: 20, points: 25,
            instructions: 'Lisez les deux documents et répondez aux questions.',
            parts: [
              {
                title: 'Document 1 — Une invitation', doc: 'Invitation',
                text: 'Bonjour à tous !\n\nPour la fin du cours A1, NOFI organise une petite fête le vendredi 26 mars, de 18 h à 20 h, dans la salle 3. Apportez un plat de votre pays ! Il y a de la musique et des jeux en français. Vous pouvez venir avec votre famille.\n\nL’équipe NOFI',
                questions: [
                  Q('La fête est…', ['le jeudi 26 mars', 'le vendredi 26 mars', 'le samedi 26 mars'], 1),
                  Q('Qu’est-ce qu’on apporte ?', ['Un cadeau', 'Un plat de son pays', 'Un livre en français'], 1),
                  Q('Qui peut venir ?', ['Seulement les étudiants', 'Les étudiants et leur famille', 'Seulement les professeurs'], 1)
                ]
              },
              {
                title: 'Document 2 — Un courriel', doc: 'Courriel',
                text: 'Salut Rania,\n\nJ’ai un nouveau travail ! Je suis serveur dans un restaurant italien au centre-ville. Je travaille le soir, de 17 h à 23 h, du mercredi au dimanche. Le lundi et le mardi, je suis libre. On va prendre un café lundi ?\n\nOmar',
                questions: [
                  Q('Quel est le nouveau travail d’Omar ?', ['Cuisinier', 'Serveur', 'Vendeur'], 1),
                  Q('Quand Omar travaille-t-il ?', ['Le matin', 'L’après-midi', 'Le soir'], 2),
                  Q('Quel jour Omar est-il libre ?', ['Le lundi', 'Le mercredi', 'Le samedi'], 0)
                ]
              }
            ]
          },
          {
            skill: 'writing', minutes: 30, points: 25, rubric: R.writingA1,
            instructions: 'Deux exercices.',
            tasks: [
              {
                title: 'Exercice 1 — Une carte postale (30 à 40 mots)', minWords: 30,
                prompt: 'Vous êtes en vacances. Écrivez une carte postale à votre professeur de français : où vous êtes, le temps qu’il fait, ce que vous faites, ce que vous aimez.',
                model: 'Bonjour Nathalie !\n\nJe suis à Québec avec ma famille. Il fait froid mais il fait soleil. Nous visitons la vieille ville et nous mangeons des crêpes. J’aime beaucoup le château Frontenac. À bientôt au cours !\n\nAhmed'
              },
              {
                title: 'Exercice 2 — Un message (40 à 50 mots)', minWords: 40,
                prompt: 'Vous cherchez un partenaire de conversation en français. Écrivez une annonce pour le tableau de NOFI : présentez-vous, dites quand vous êtes libre et ce que vous aimez faire, et donnez votre numéro.',
                model: 'Bonjour ! Je m’appelle Elena, j’ai 27 ans et je suis ukrainienne. J’apprends le français au niveau A1. Je cherche un partenaire pour parler français le mardi ou le jeudi soir, dans un café. J’aime la cuisine, la musique et les promenades. Mon numéro : 705 555-0123.'
              }
            ]
          },
          {
            skill: 'speaking', minutes: 10, points: 25, rubric: R.speakingA1,
            instructions: 'Deux parties. Lisez les sujets, préparez-vous, puis enregistrez.',
            prep: 'Préparation : 2 à 3 minutes avant de commencer.',
            tasks: [
              {
                title: 'Partie 1 — Parlez de vous (2 minutes)', seconds: 120,
                prompt: 'Présentez-vous et parlez de votre famille, de votre maison et de votre journée.',
                hints: ['Je m’appelle…', 'Dans ma famille…', 'J’habite dans…', 'Le matin, je…'],
                model: 'Je m’appelle Carlos, j’ai quarante ans et je suis colombien. J’habite à Sudbury avec ma femme et mes deux enfants. Nous habitons dans une maison avec trois chambres. Je me lève à six heures et je travaille dans une usine. Le soir, je joue avec mes enfants et je prépare le souper.'
              },
              {
                title: 'Partie 2 — Jeu de rôle (2 minutes)', seconds: 120,
                prompt: 'Vous voulez vous inscrire à la bibliothèque. Vous parlez à l’employé : vous dites bonjour, vous donnez vos informations (nom, adresse, téléphone) et vous demandez les horaires.',
                hints: ['Bonjour, je voudrais…', 'Mon nom est…', 'J’habite au…', 'C’est ouvert quand ?'],
                model: '— Bonjour, je voudrais une carte de bibliothèque, s’il vous plaît.\n— Bien sûr. Votre nom ?\n— Je m’appelle Carlos Ruiz. R-U-I-Z.\n— Votre adresse ?\n— J’habite au 22, rue King.\n— Et votre téléphone ?\n— C’est le 705 555-0177.\n— Merci. Voilà votre carte.\n— Merci ! La bibliothèque est ouverte quand ?\n— Du mardi au dimanche.\n— Parfait, merci, au revoir !'
              }
            ]
          }
        ]
      }
    ]
  });

  // ======================= NOFI A2 =======================
  E.tracks.push({
    id: 'nofi-a2', group: 'nofi', name: 'NOFI A2', level: 'A2',
    blurb: 'Elementary: telling past events, making plans, work and health. Three unit assignments and the end-of-level exam.',
    tests: [
      assignment('nofi-a2-u1', 'Assignment 1 — Souvenirs',
        'Unit 1: passé composé with avoir and être, the imparfait for description, time expressions. About 40 minutes.',
        {
          title: 'Mon premier hiver',
          script: [{ s: 'Kofi', t: 'Je suis arrivé au Canada en novembre deux mille vingt-deux. Quand je suis sorti de l’aéroport, il neigeait et il faisait moins vingt ! Je n’avais pas de manteau chaud. Le lendemain, mon cousin m’a emmené dans un magasin et j’ai acheté des bottes, un manteau et une tuque. Maintenant, j’adore l’hiver : j’ai même appris à patiner.' }],
          questions: [
            Q('Quand Kofi est-il arrivé au Canada ?', ['En novembre', 'En décembre', 'En janvier'], 0),
            Q('Qu’est-ce que Kofi n’avait pas ?', ['De passeport', 'De manteau chaud', 'D’argent'], 1),
            Q('Que pense Kofi de l’hiver maintenant ?', ['Il le déteste.', 'Il l’adore.', 'Il a toujours froid.'], 1)
          ]
        },
        {
          title: 'Le blogue de Sara', doc: 'Blogue',
          text: 'Quand j’étais petite, j’habitais au Liban, dans un village près de la mer. Tous les étés, ma grand-mère préparait des gâteaux et nous allions à la plage avec mes cousins. Un jour, à dix ans, je suis tombée d’un arbre et je me suis cassé le bras ! J’ai passé tout l’été à la maison. Mais ma grand-mère m’a appris à cuisiner, et aujourd’hui, je suis cheffe dans un restaurant à Ottawa.',
          questions: [
            Q('Quand elle était petite, Sara habitait…', ['en ville', 'près de la mer', 'à la montagne'], 1),
            Q('Qu’est-ce qui est arrivé à Sara à dix ans ?', ['Elle s’est cassé le bras.', 'Elle a perdu sa grand-mère.', 'Elle a déménagé.'], 0),
            Q('Qu’est-ce que la grand-mère lui a appris ?', ['À nager', 'À cuisiner', 'À lire'], 1),
            Q('Aujourd’hui, Sara est…', ['professeure', 'cheffe', 'médecin'], 1)
          ]
        },
        {
          title: 'Un souvenir (60 à 80 mots)', minWords: 60,
          prompt: 'Racontez un bon souvenir de votre enfance ou de votre arrivée au Canada. Décrivez la situation (imparfait) et racontez ce qui s’est passé (passé composé).',
          model: 'Quand j’avais douze ans, j’habitais à Manille avec mes parents et mes trois sœurs. Notre maison était petite mais toujours pleine de musique. Un jour, pour mon anniversaire, mon père m’a offert une guitare. Je n’ai pas dormi de la nuit ! Le lendemain, j’ai commencé à prendre des cours avec mon oncle. Deux ans plus tard, j’ai joué devant toute l’école. C’était le plus beau jour de mon enfance.'
        },
        {
          title: 'Votre week-end dernier (1 min 30)', seconds: 90,
          prompt: 'Racontez votre week-end dernier : ce que vous avez fait, avec qui, où vous êtes allé(e), et comment c’était.',
          hints: ['Samedi matin, j’ai…', 'Ensuite, je suis allé(e)…', 'Il faisait…', 'C’était…'],
          model: 'Samedi matin, j’ai fait le ménage et je suis allée au marché avec ma voisine. Il faisait beau mais froid. L’après-midi, j’ai regardé un film avec mes enfants. Dimanche, nous sommes allés chez des amis pour le dîner. Nous avons mangé un couscous délicieux. C’était un week-end calme et agréable.'
        }, 0.92),

      assignment('nofi-a2-u2', 'Assignment 2 — Voyages et projets',
        'Unit 2: futur proche and futur simple, transport, booking a trip, asking for information. About 40 minutes.',
        {
          title: 'À la gare',
          script: [
            { s: 'Client', t: 'Bonjour, je voudrais un billet pour Ottawa, vendredi matin.' },
            { s: 'Employée', t: 'Il y a un train à sept heures dix et un autre à onze heures. Le premier est direct, le deuxième s’arrête à Toronto.' },
            { s: 'Client', t: 'Je vais prendre le train direct. C’est combien ?' },
            { s: 'Employée', t: 'Quatre-vingt-cinq dollars l’aller simple, ou soixante-dix avec la carte jeunesse.' },
            { s: 'Client', t: 'J’ai vingt-cinq ans, je peux avoir la carte ?' },
            { s: 'Employée', t: 'Oui, jusqu’à vingt-cinq ans. Vous avez de la chance !' }
          ],
          questions: [
            Q('À quelle heure part le train direct ?', ['7 h 10', '11 h', '17 h 10'], 0),
            Q('Combien le client va-t-il payer ?', ['70 $', '85 $', '25 $'], 0),
            Q('Pourquoi le client a-t-il de la chance ?', ['Le train est gratuit.', 'Il a encore l’âge pour la carte jeunesse.', 'Il y a une place en première classe.'], 1)
          ]
        },
        {
          title: 'Une brochure touristique', doc: 'Brochure',
          heading: 'Découvrez l’île Manitoulin !',
          text: 'La plus grande île d’eau douce au monde vous attend. En été, vous pourrez faire du kayak, visiter les villages anichinabés et assister à un pow-wow. Le traversier part de Tobermory deux fois par jour, de mai à octobre ; la traversée dure une heure quarante-cinq. Réservez votre place à l’avance en juillet et en août : les bateaux sont souvent complets.',
          questions: [
            Q('Quelle activité peut-on faire en été ?', ['Du ski', 'Du kayak', 'De la plongée'], 1),
            Q('D’où part le traversier ?', ['De Sudbury', 'De Tobermory', 'De Toronto'], 1),
            Q('Combien de temps dure la traversée ?', ['45 minutes', '1 h 45', '2 h 45'], 1),
            Q('Pourquoi faut-il réserver en juillet et en août ?', ['Les prix augmentent.', 'Les bateaux sont souvent pleins.', 'Il n’y a qu’un bateau par semaine.'], 1)
          ]
        },
        {
          title: 'Mes prochaines vacances (60 à 80 mots)', minWords: 60,
          prompt: 'Vous écrivez à un ami pour lui parler de vos prochaines vacances : où vous allez aller, avec qui, comment, ce que vous allez faire. Proposez-lui de venir avec vous.',
          model: 'Salut Daniel !\n\nCet été, je vais partir une semaine à l’île Manitoulin avec ma copine. Nous allons prendre la voiture jusqu’à Tobermory, puis le traversier. Nous allons dormir dans un camping au bord du lac. Je voudrais faire du kayak et visiter un village anichinabé. Il y aura aussi un pow-wow en août. Tu veux venir avec nous ? Il reste de la place dans la voiture !\n\nÀ bientôt,\nMaria'
        },
        {
          title: 'Réserver un hôtel (1 min 30)', seconds: 90,
          prompt: 'Vous téléphonez à un hôtel à Québec. Vous réservez une chambre : les dates, le nombre de personnes, le prix, le déjeuner, le stationnement.',
          hints: ['Je voudrais réserver…', 'Du … au …', 'C’est combien par nuit ?', 'Le déjeuner est compris ?', 'Il y a un stationnement ?'],
          model: 'Bonjour, je voudrais réserver une chambre pour deux personnes, du douze au quinze juillet. C’est combien par nuit ? … Est-ce que le déjeuner est compris ? … Et il y a un stationnement pour la voiture ? … Très bien, je vais réserver. Mon nom est Okafor. Je peux payer par carte de crédit à l’arrivée ? Merci beaucoup !'
        }, 0.92),

      assignment('nofi-a2-u3', 'Assignment 3 — Travail et santé',
        'Unit 3: jobs and the workplace, a job interview, the body and health, giving advice (il faut, devoir). About 40 minutes.',
        {
          title: 'Chez le médecin',
          script: [
            { s: 'Médecin', t: 'Bonjour madame, qu’est-ce qui ne va pas ?' },
            { s: 'Patiente', t: 'J’ai mal à la gorge depuis trois jours et je tousse beaucoup la nuit.' },
            { s: 'Médecin', t: 'Vous avez de la fièvre ?' },
            { s: 'Patiente', t: 'Un peu, hier soir.' },
            { s: 'Médecin', t: 'C’est un rhume. Il faut boire beaucoup d’eau et vous reposer. Prenez ce sirop trois fois par jour. Si vous n’allez pas mieux dans une semaine, revenez me voir.' }
          ],
          questions: [
            Q('Depuis quand la patiente est-elle malade ?', ['Depuis hier', 'Depuis trois jours', 'Depuis une semaine'], 1),
            Q('Qu’est-ce que le médecin conseille ?', ['Faire du sport', 'Boire de l’eau et se reposer', 'Aller à l’hôpital'], 1),
            Q('Quand doit-elle revenir ?', ['Demain', 'Si elle ne va pas mieux dans une semaine', 'Dans un mois'], 1)
          ]
        },
        {
          title: 'Une offre d’emploi', doc: 'Offre d’emploi',
          heading: 'Épicerie Fraîcheur — Commis d’épicerie (temps partiel)',
          text: 'Nous cherchons une personne dynamique pour placer les produits et aider les clients. Horaire : 20 heures par semaine, surtout le soir et le week-end. Vous devez parler français et anglais. Pas d’expérience nécessaire : nous vous formons ! Salaire : 17,50 $ de l’heure. Présentez-vous avec votre CV au service à la clientèle.',
          questions: [
            Q('C’est un emploi…', ['à temps plein', 'à temps partiel', 'pour l’été seulement'], 1),
            Q('Quand faut-il surtout travailler ?', ['Le matin en semaine', 'Le soir et le week-end', 'La nuit'], 1),
            Q('Faut-il de l’expérience ?', ['Oui, deux ans', 'Oui, un an', 'Non'], 2),
            Q('Comment faut-il postuler ?', ['Par courriel', 'Par téléphone', 'En personne, avec son CV'], 2)
          ]
        },
        {
          title: 'Une lettre de motivation courte (60 à 80 mots)', minWords: 60,
          prompt: 'Vous voulez le poste de commis à l’Épicerie Fraîcheur. Écrivez un courriel court : présentez-vous, parlez de vos qualités et de vos disponibilités, et demandez une entrevue.',
          model: 'Madame, Monsieur,\n\nJe m’appelle Tran Minh et je voudrais le poste de commis d’épicerie à temps partiel. J’habite près de votre magasin. Je parle vietnamien, anglais et français. Je suis ponctuel, souriant et j’aime aider les gens. Au Vietnam, j’ai travaillé deux ans dans un marché. Je suis disponible tous les soirs après 17 h et le week-end. Est-ce que je peux vous rencontrer pour une entrevue ?\n\nMerci et bonne journée,\nTran Minh'
        },
        {
          title: 'Une entrevue d’embauche (1 min 30)', seconds: 90,
          prompt: 'Vous passez une entrevue pour un emploi. Répondez à ces questions : Parlez-moi de vous. Quelle expérience avez-vous ? Quelles sont vos qualités ? Quand êtes-vous disponible ?',
          hints: ['Je m’appelle… et je…', 'J’ai travaillé comme…', 'Je suis… (organisé, ponctuel…)', 'Je suis disponible…'],
          model: 'Je m’appelle Amal, j’ai trente ans et j’habite à Sudbury depuis un an. Dans mon pays, j’ai travaillé cinq ans comme caissière dans un supermarché. Je suis très organisée, ponctuelle et patiente avec les clients. Je parle arabe, anglais et un peu de français, et je suis des cours chez NOFI. Je suis disponible du lundi au samedi, le jour et le soir.'
        }, 0.92),

      // ---------- NOFI A2 final exam ----------
      {
        id: 'nofi-a2-exam', title: 'NOFI A2 — Final exam', kind: 'exam', scoring: 'nofi',
        intro: 'The end-of-level exam for NOFI A2. It covers units 1 to 3 and all four skills, each out of 25. You pass with 60 out of 100.',
        sections: [
          {
            skill: 'listening', minutes: 15, points: 25, rate: 0.92,
            instructions: 'Écoutez les trois documents (deux fois maximum) et répondez aux questions.',
            parts: [
              {
                title: 'Document 1 — Un message vocal',
                script: [{ s: 'Patricia', t: 'Bonjour Hassan, c’est Patricia, des ressources humaines. Nous avons bien reçu votre CV. Nous aimerions vous rencontrer pour une entrevue mardi prochain à dix heures. Pouvez-vous apporter une copie de votre diplôme ? Rappelez-moi au poste deux cent quatorze pour confirmer. Merci !' }],
                questions: [
                  Q('Pourquoi Patricia appelle-t-elle ?', ['Pour proposer une entrevue', 'Pour refuser une candidature', 'Pour demander un CV'], 0),
                  Q('Que doit apporter Hassan ?', ['Une photo', 'Une copie de son diplôme', 'Une lettre de référence'], 1)
                ]
              },
              {
                title: 'Document 2 — Une conversation entre amis',
                script: [
                  { s: 'Léa', t: 'Alors, ton déménagement à Sault-Sainte-Marie, ça s’est bien passé ?' },
                  { s: 'Malik', t: 'Oui, mais c’était fatigant ! On a mis deux jours pour tout transporter. Et il a plu pendant tout le voyage.' },
                  { s: 'Léa', t: 'Et le nouvel appartement ?' },
                  { s: 'Malik', t: 'Il est plus grand et moins cher qu’à Toronto. Le mois prochain, on va peindre la chambre du bébé. Tu viendras nous aider ?' },
                  { s: 'Léa', t: 'Avec plaisir !' }
                ],
                questions: [
                  Q('Combien de temps a duré le déménagement ?', ['Une journée', 'Deux jours', 'Une semaine'], 1),
                  Q('Comment est le nouvel appartement ?', ['Plus petit et plus cher', 'Plus grand et moins cher', 'Comme celui de Toronto'], 1)
                ]
              },
              {
                title: 'Document 3 — À la radio',
                script: [{ s: 'N', t: 'Et maintenant, nos conseils santé pour l’hiver. D’abord, lavez-vous souvent les mains : c’est la meilleure protection contre la grippe. Ensuite, même s’il fait froid, sortez marcher au moins trente minutes par jour, pour profiter de la lumière. Enfin, pensez à vous faire vacciner : c’est gratuit dans les pharmacies de l’Ontario.' }],
                questions: [
                  Q('Quelle est la meilleure protection contre la grippe, selon la radio ?', ['Rester à la maison', 'Se laver souvent les mains', 'Boire du thé'], 1),
                  Q('Où peut-on se faire vacciner gratuitement ?', ['Dans les pharmacies', 'À l’école', 'Au travail'], 0)
                ]
              }
            ]
          },
          {
            skill: 'reading', minutes: 20, points: 25,
            instructions: 'Lisez les deux documents et répondez aux questions.',
            parts: [
              {
                title: 'Document 1 — Un témoignage', doc: 'Journal NOFI',
                text: 'Je m’appelle Irina. Je suis arrivée d’Ukraine il y a dix-huit mois. Au début, c’était difficile : je ne parlais pas français et je ne connaissais personne. Je me suis inscrite chez NOFI et, trois fois par semaine, j’ai suivi les cours du soir. J’ai rencontré des gens de vingt pays différents ! L’été dernier, j’ai fait du bénévolat au festival franco-ontarien. Grâce à cette expérience, j’ai trouvé un emploi dans une école francophone. L’an prochain, je vais commencer une formation d’aide-enseignante.',
                questions: [
                  Q('Quand Irina est-elle arrivée au Canada ?', ['Il y a 6 mois', 'Il y a 18 mois', 'Il y a 3 ans'], 1),
                  Q('Comment Irina a-t-elle trouvé son emploi ?', ['Par une annonce', 'Grâce à son bénévolat', 'Grâce à sa famille'], 1),
                  Q('Que va faire Irina l’an prochain ?', ['Une formation', 'Un voyage en Ukraine', 'Des cours d’anglais'], 0)
                ]
              },
              {
                title: 'Document 2 — Une affiche', doc: 'Affiche',
                heading: 'Clinique sans rendez-vous — Nouveaux horaires',
                text: 'À partir du 1er février, la clinique sera ouverte du lundi au vendredi de 8 h à 20 h, et le samedi de 9 h à 13 h. Fermée le dimanche.\n\nApportez votre carte Santé de l’Ontario. Si vous n’avez pas encore de carte, apportez une pièce d’identité et une preuve d’adresse.\n\nEn cas d’urgence, appelez le 911 ou allez directement à l’hôpital.',
                questions: [
                  Q('Le samedi, la clinique ferme à…', ['13 h', '17 h', '20 h'], 0),
                  Q('Sans carte Santé, il faut apporter…', ['de l’argent', 'une pièce d’identité et une preuve d’adresse', 'une lettre du médecin'], 1),
                  Q('En cas d’urgence, que faut-il faire ?', ['Aller à la clinique', 'Appeler le 911 ou aller à l’hôpital', 'Attendre lundi'], 1)
                ]
              }
            ]
          },
          {
            skill: 'writing', minutes: 30, points: 25, rubric: R.writingA2,
            instructions: 'Deux exercices de 60 à 80 mots.',
            tasks: [
              {
                title: 'Exercice 1 — Raconter (60 à 80 mots)', minWords: 60,
                prompt: 'Vous avez participé à une fête ou à un événement de votre communauté. Racontez sur le blogue de NOFI : où c’était, avec qui, ce que vous avez fait et ce que vous avez aimé.',
                model: 'Le mois dernier, je suis allé au festival du Nouvel An lunaire au centre communautaire avec ma femme et nos enfants. Il y avait beaucoup de monde et l’ambiance était très chaleureuse. Nous avons regardé la danse du lion et mangé des raviolis faits maison. Mes enfants ont participé à un atelier de lanternes. J’ai aussi rencontré une famille vietnamienne très sympathique. J’ai adoré cette journée et nous y retournerons l’an prochain.'
              },
              {
                title: 'Exercice 2 — Donner des conseils (60 à 80 mots)', minWords: 60,
                prompt: 'Un ami va bientôt arriver dans le Nord de l’Ontario en hiver. Il vous demande des conseils. Écrivez-lui un courriel : comment s’habiller, quoi faire, où aller, ce qu’il faut éviter.',
                model: 'Salut Mateo !\n\nJe suis content que tu arrives bientôt ! Attention, il fait très froid en janvier. Il faut acheter un bon manteau, des bottes chaudes, des mitaines et une tuque. Tu devrais aussi essayer le patin et la raquette : c’est très amusant ! Le week-end, va au festival d’hiver, il y a plein d’activités gratuites. Par contre, ne conduis pas pendant les tempêtes de neige. Je t’attends à l’aéroport !\n\nNoah'
              }
            ]
          },
          {
            skill: 'speaking', minutes: 10, points: 25, rubric: R.speakingA2,
            instructions: 'Deux parties. Préparez-vous 2 à 3 minutes, puis enregistrez.',
            prep: 'Préparation : 2 à 3 minutes avant de commencer.',
            tasks: [
              {
                title: 'Partie 1 — Monologue (2 minutes)', seconds: 120,
                prompt: 'Parlez de votre vie avant et maintenant : où vous habitiez avant, ce que vous faisiez, ce qui a changé depuis votre arrivée, et vos projets pour l’avenir.',
                hints: ['Avant, j’habitais…', 'Je travaillais comme…', 'Depuis que je suis ici…', 'L’année prochaine, je vais…'],
                model: 'Avant, j’habitais à Lagos, au Nigeria. Je travaillais comme électricien dans une grande entreprise. La ville était très grande et bruyante. Il y a deux ans, je suis arrivé à Timmins avec ma famille. Ici, la vie est plus calme et la nature est magnifique, mais l’hiver est très long ! Maintenant, je travaille dans une mine et j’apprends le français chez NOFI. L’année prochaine, je vais passer mon permis d’électricien de l’Ontario.'
              },
              {
                title: 'Partie 2 — Jeu de rôle (3 minutes)', seconds: 180,
                prompt: 'Vous avez acheté un téléphone il y a une semaine, mais il ne fonctionne pas bien. Vous retournez au magasin. Vous expliquez le problème, vous demandez un échange ou un remboursement, et vous trouvez une solution avec le vendeur.',
                hints: ['J’ai acheté… il y a…', 'Le problème, c’est que…', 'Est-ce que je peux…', 'Voici mon reçu.', 'D’accord, merci.'],
                model: '— Bonjour, j’ai acheté ce téléphone ici il y a une semaine, mais il ne fonctionne pas bien.\n— Quel est le problème ?\n— La batterie se vide en deux heures et l’écran s’éteint tout seul. J’ai déjà essayé de le redémarrer.\n— Vous avez votre reçu ?\n— Oui, voici mon reçu. Est-ce que je peux avoir un remboursement ?\n— Nous pouvons l’échanger contre un nouveau.\n— D’accord, un échange, c’est parfait. Est-ce que je peux le tester avant de partir ?\n— Bien sûr.\n— Merci beaucoup, vous êtes très aimable.'
              }
            ]
          }
        ]
      }
    ]
  });
})();
