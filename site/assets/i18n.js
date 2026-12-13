/* NOFI — EN / FR language switch.
 *
 * The pages are written in English. This script swaps every piece of visible
 * text (and placeholders, alt text, aria-labels) for its French version when
 * the FR button is pressed, and back again for EN. The choice is remembered
 * in this browser, and ?lang=fr / ?lang=en in a link forces a language.
 *
 * To change a French wording, edit the FR table below. Keys must match the
 * English text exactly (extra spaces / line breaks are ignored).
 */
(function () {
  'use strict';

  var FR = {
    // ---- Shared header / footer ----
    'Winter Cohort begins': 'La session d’hiver commence le',
    'January 4, 2027': '4 janvier 2027',
    '— In-person in Northern Ontario & live online.': '— en personne dans le Nord de l’Ontario et en direct en ligne.',
    '— new groups every two weeks until March 15. In person in Northern Ontario & live online.':
      '— un nouveau groupe toutes les deux semaines jusqu’au 15 mars. En personne dans le Nord de l’Ontario et en direct en ligne.',
    'NOFI — Northern Ontario French Institute': 'NOFI — Institut français du Nord de l’Ontario',
    'Primary': 'Navigation principale',
    'Overview': 'Accueil',
    'Programs & Fees': 'Programmes et frais',
    'Registration': 'Inscription',
    'Language switch': 'Choix de la langue',
    'Register now': 'Inscrivez-vous',
    'Northern Ontario French Institute — La langue, La culture, L’avenir. Standard A1–C2 classes and DELF/TCF/TEF preparation in person and online.':
      'Institut français du Nord de l’Ontario — La langue, la culture, l’avenir. Cours réguliers de A1 à C2 et préparation au DELF, TCF et TEF, en personne et en ligne.',
    'Contact, Office & Socials': 'Contact, bureau et réseaux sociaux',
    '[OFFICE STREET ADDRESS, NORTHERN ONTARIO] • [MAP LINK]': '[ADRESSE DU BUREAU, NORD DE L’ONTARIO] • [LIEN VERS LA CARTE]',
    'Scan to register for NOFI': 'Balayez pour vous inscrire à NOFI',
    'Scan to Register': 'Balayez pour vous inscrire',
    'Opens Registration Form': 'Ouvre le formulaire d’inscription',

    // ---- Home ----
    'NORTHERN ONTARIO FRENCH INSTITUTE • WINTER COHORT': 'INSTITUT FRANÇAIS DU NORD DE L’ONTARIO • SESSION D’HIVER',
    'French courses from A1 to C2 and DELF / TCF / TEF preparation, taught by native French speakers. Join us in person in Northern Ontario or live online — classes begin January 4, 2027.':
      'Des cours de français de A1 à C2 et une préparation au DELF, TCF et TEF, donnés par des francophones natifs. Joignez-vous à nous en personne dans le Nord de l’Ontario ou en direct en ligne — les cours commencent le 4 janvier 2027.',
    'View programs & fees': 'Voir les programmes et frais',
    'Winter cohort at a glance': 'La session d’hiver en bref',
    'Winter Cohort at a glance': 'La session d’hiver en bref',
    'Open': 'Ouvert',
    'Classes start': 'Début des cours',
    'Levels': 'Niveaux',
    'Format': 'Formule',
    'In-person & Online': 'En personne et en ligne',
    'Exam prep': 'Préparation aux examens',
    'Questions? Call': 'Des questions? Appelez au',
    'or email': 'ou écrivez à',
    'HOW WE TEACH': 'NOTRE APPROCHE',
    'Standard classes, assignments, and assessments — in every program.': 'Cours réguliers, devoirs et évaluations — dans chaque programme.',
    'Live classes': 'Cours en direct',
    'Small groups led by native French speakers, in our Northern Ontario classroom or live online — the same curriculum either way.':
      'De petits groupes animés par des francophones natifs, dans notre salle de classe du Nord de l’Ontario ou en direct en ligne — le même programme dans les deux cas.',
    'Weekly assignments': 'Devoirs hebdomadaires',
    'Graded reading, writing, and listening work every week, with written feedback so you know exactly what to practise next.':
      'Des travaux notés de lecture, d’écriture et d’écoute chaque semaine, avec des commentaires écrits pour savoir exactement quoi pratiquer ensuite.',
    'Progress assessments': 'Évaluations des progrès',
    'Structured checkpoints mapped to the CEFR scale, so you can see your level move from A1 toward C2.':
      'Des étapes d’évaluation alignées sur le CECR, pour voir votre niveau progresser de A1 vers C2.',
    'YOUR PATH': 'VOTRE PARCOURS',
    'From your first “bonjour” to full fluency.': 'De votre premier « bonjour » à l’aisance complète.',
    'See all programs': 'Voir tous les programmes',
    'Discovery': 'Découverte',
    'Greetings, pronunciation, everyday words.': 'Salutations, prononciation, mots du quotidien.',
    'Elementary': 'Élémentaire',
    'Past & future, simple workplace talk.': 'Passé et futur, échanges simples au travail.',
    'Threshold': 'Seuil',
    'Handle most daily situations with ease.': 'Gérer la plupart des situations quotidiennes avec aisance.',
    'Independent': 'Indépendant',
    'Argue a point, work in French.': 'Défendre un point de vue, travailler en français.',
    'Advanced': 'Avancé',
    'Academic writing, nuanced debate.': 'Rédaction universitaire, débats nuancés.',
    'Mastery': 'Maîtrise',
    'Near-native precision and style.': 'Précision et style proches de ceux d’un natif.',
    'EXAM PREPARATION': 'PRÉPARATION AUX EXAMENS',
    'Ready for DELF, TCF, and TEF.': 'Prêt pour le DELF, le TCF et le TEF.',
    'Whether you need a diploma, a university admission, or CLB points for Canadian immigration, our prep courses train you on the real exam format.':
      'Que vous ayez besoin d’un diplôme, d’une admission universitaire ou de points NCLC pour l’immigration au Canada, nos cours de préparation vous entraînent sur le format réel de l’examen.',
    'Official diploma': 'Diplôme officiel',
    'B1 / B2 intensive with timed mock exams and rubric-based oral feedback.': 'Intensif B1 / B2 avec examens blancs chronométrés et rétroaction orale fondée sur des grilles.',
    'Timed listening and reading drills plus structured essay templates.': 'Exercices chronométrés d’écoute et de lecture, plus des modèles de rédaction structurés.',
    'Oral simulations and strategy focused on reaching CLB 7+.': 'Simulations orales et stratégies pour atteindre le NCLC 7+.',
    'HOW TO JOIN': 'COMMENT S’INSCRIRE',
    'Three steps to your first class.': 'Trois étapes jusqu’à votre premier cours.',
    'Register online': 'Inscrivez-vous en ligne',
    'Fill in the short registration form, or scan the QR code on our posters.': 'Remplissez le court formulaire d’inscription ou balayez le code QR de nos affiches.',
    'Placement check': 'Test de classement',
    'A 20-minute chat with a native instructor confirms the right level for you.': 'Une conversation de 20 minutes avec un ou une enseignante native confirme le bon niveau pour vous.',
    'Start January 4': 'Début le 4 janvier',
    'Join your cohort in person or online and begin your weekly classes.': 'Rejoignez votre groupe en personne ou en ligne et commencez vos cours hebdomadaires.',
    'Seats for the January 4 cohort are limited.': 'Les places pour la session du 4 janvier sont limitées.',
    'Save your spot today — we’ll contact you to confirm your level and schedule.': 'Réservez votre place dès aujourd’hui — nous vous contacterons pour confirmer votre niveau et votre horaire.',

    // ---- Programs catalog ----
    'ACADEMIC CATALOG • JANUARY 4 COHORT': 'CATALOGUE DES COURS • SESSION DU 4 JANVIER',
    'CEFR A1–C2 Courses & DELF / TCF / TEF Preparation': 'Cours CECR A1–C2 et préparation au DELF / TCF / TEF',
    'Every NOFI program combines live instruction from native French speakers, weekly graded assignments, and structured progress assessments.':
      'Chaque programme NOFI combine un enseignement en direct par des francophones natifs, des devoirs notés chaque semaine et des évaluations structurées des progrès.',
    'Filter by program category': 'Filtrer par catégorie de programme',
    'All Programs (6)': 'Tous les programmes (6)',
    'Standard A1–C2': 'Cours réguliers A1–C2',
    'DELF / TCF / TEF Prep': 'Préparation DELF / TCF / TEF',
    'French A1 — Discovery': 'Français A1 — Découverte',
    'Build essential pronunciation, present-tense conversation, and everyday vocabulary with guided weekly assignments.':
      'Acquérez la prononciation essentielle, la conversation au présent et le vocabulaire courant grâce à des devoirs hebdomadaires guidés.',
    '12 weeks': '12 semaines',
    '8 weeks': '8 semaines',
    '6–12 weeks': '6 à 12 semaines',
    'Starts Jan 4': 'Début le 4 janvier',
    'Register for A1': 'S’inscrire au A1',
    'French A2 — Elementary': 'Français A2 — Élémentaire',
    'Narrate past and future events, handle workplace interactions, and complete bi-weekly listening and writing assessments.':
      'Racontez des événements passés et futurs, gérez les échanges au travail et réalisez des évaluations d’écoute et d’écriture aux deux semaines.',
    'Register for A2': 'S’inscrire au A2',
    'French B1–B2 — Independent': 'Français B1–B2 — Indépendant',
    'Structured argumentation, nuanced reading, and professional fluency aligned with CLB 7+ benchmarks.':
      'Argumentation structurée, lecture nuancée et aisance professionnelle alignées sur les niveaux NCLC 7+.',
    'Register for B1–B2': 'S’inscrire au B1–B2',
    'French C1–C2 — Mastery': 'Français C1–C2 — Maîtrise',
    'Executive synthesis, academic writing, and spontaneous debate led by native francophone instructors.':
      'Synthèse de haut niveau, rédaction universitaire et débats spontanés animés par des enseignants francophones natifs.',
    'Online & Seminar': 'En ligne et séminaire',
    'Register for C1–C2': 'S’inscrire au C1–C2',
    'DELF B1 / B2 Intensive': 'DELF B1 / B2 intensif',
    'Official diploma preparation covering all four competencies with timed mock exams and rubric-based oral feedback.':
      'Préparation au diplôme officiel couvrant les quatre compétences, avec examens blancs chronométrés et rétroaction orale fondée sur des grilles.',
    'Mock Exams Included': 'Examens blancs inclus',
    'Enroll in DELF': 'S’inscrire au DELF',
    'TCF / TEF Canada Prep': 'Préparation TCF / TEF Canada',
    'High-yield strategy for Canadian immigration candidates: timed listening drills, structured essay templates, and oral simulations.':
      'Une stratégie efficace pour les candidats à l’immigration au Canada : exercices d’écoute chronométrés, modèles de rédaction structurés et simulations orales.',
    'CLB 7+ Focus': 'Objectif NCLC 7+',
    'Enroll in TCF/TEF': 'S’inscrire au TCF/TEF',
    'Unsure whether to start at A2, B1, or Exam Prep?': 'Vous hésitez entre A2, B1 ou la préparation aux examens?',
    'Book a 20-minute diagnostic assessment with a native French instructor before the January 4 cohort begins.':
      'Réservez une évaluation diagnostique de 20 minutes avec un ou une enseignante francophone native avant le début de la session du 4 janvier.',
    'Book Placement Assessment': 'Réserver un test de classement',

    // ---- Registration ----
    'REGISTRATION • JANUARY 4 COHORT': 'INSCRIPTION • SESSION DU 4 JANVIER',
    'Register for the Winter Cohort': 'Inscription à la session d’hiver',
    'Tell us a little about yourself and your goals. A NOFI instructor will contact you within two business days to confirm your level, schedule, and fees.':
      'Parlez-nous un peu de vous et de vos objectifs. Un membre de l’équipe enseignante de NOFI vous contactera d’ici deux jours ouvrables pour confirmer votre niveau, votre horaire et les frais.',
    'Your details': 'Vos coordonnées',
    'Full name': 'Nom complet',
    'Please enter your name.': 'Veuillez entrer votre nom.',
    'Email': 'Courriel',
    'Please enter a valid email.': 'Veuillez entrer un courriel valide.',
    'Phone': 'Téléphone',
    'Please enter a phone number.': 'Veuillez entrer un numéro de téléphone.',
    'City / Town': 'Ville',
    'e.g. Sault Ste. Marie': 'p. ex. Sault Ste. Marie',
    'Program': 'Programme',
    'Which program are you interested in?': 'Quel programme vous intéresse?',
    'Choose a program…': 'Choisissez un programme…',
    'Not sure yet — book a placement assessment': 'Je ne sais pas encore — réserver un test de classement',
    'Please choose a program.': 'Veuillez choisir un programme.',
    'Your current French level': 'Votre niveau de français actuel',
    'Beginner': 'Débutant',
    'Not sure': 'Je ne sais pas',
    'How would you like to attend?': 'Comment souhaitez-vous suivre les cours?',
    'In person': 'En personne',
    'Classroom in Northern Ontario': 'En classe dans le Nord de l’Ontario',
    'Live online': 'En direct en ligne',
    'Join from anywhere in Canada': 'De partout au Canada',
    'Please choose how you’d like to attend.': 'Veuillez choisir comment vous souhaitez suivre les cours.',
    'Goals & schedule': 'Objectifs et horaire',
    'Schedule': 'Horaire',
    'Tell us more': 'Dites-nous-en plus',
    '(optional)': '(facultatif)',
    'Your goals, who referred you, exam dates or accessibility needs': 'Vos objectifs, qui vous a recommandé, vos dates d’examen ou vos besoins d’accessibilité',
    'Your group starts': 'Votre groupe commence le',
    'A confirmation is on its way to': 'Une confirmation a été envoyée à',
    '. Not there? Check your spam folder.': '. Vous ne la voyez pas? Vérifiez vos courriels indésirables.',
    'Nothing to pay today — we send a secure payment link after your placement call.': 'Rien à payer aujourd’hui — nous vous envoyons un lien de paiement sécurisé après votre appel de classement.',
    'Skip to main content': 'Passer au contenu principal',
    'Contact': 'Contact',
    'Packages': 'Forfaits',
    'Why are you learning French?': 'Pourquoi apprenez-vous le français?',
    '(choose any)': '(choix multiples)',
    'Work / career': 'Travail / carrière',
    'Immigration (CLB score)': 'Immigration (score NCLC)',
    'School / university': 'École / université',
    'Personal interest / travel': 'Intérêt personnel / voyages',
    'Preferred class time': 'Moment préféré pour les cours',
    'Weekday evenings': 'Soirs de semaine',
    'Weekday daytime': 'Jours de semaine',
    'Weekends': 'Fins de semaine',
    'Flexible': 'Flexible',
    'Anything else we should know?': 'Autre chose à nous dire?',
    'Exam date, previous French classes, accessibility needs…': 'Date d’examen, cours de français antérieurs, besoins d’accessibilité…',
    'I agree that NOFI may contact me by phone or email about my registration.': 'J’accepte que NOFI me contacte par téléphone ou par courriel au sujet de mon inscription.',
    'Please agree so we can contact you.': 'Veuillez donner votre accord pour que nous puissions vous contacter.',
    '* Required': '* Obligatoire',
    'Submit registration': 'Envoyer l’inscription',
    'Sending…': 'Envoi en cours…',
    'Registration is temporarily unavailable. Please call us at (226) 977-6193.': 'L’inscription en ligne est temporairement indisponible. Veuillez nous appeler au (226) 977-6193.',
    'Some details need fixing — please check the highlighted fields.': 'Certains renseignements sont à corriger — veuillez vérifier les champs en surbrillance.',
    'Something went wrong. Please try again, or call us at (226) 977-6193.': 'Une erreur est survenue. Veuillez réessayer ou nous appeler au (226) 977-6193.',
    'We couldn’t reach the server. Please check your connection and try again, or call us at (226) 977-6193.':
      'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez, ou appelez-nous au (226) 977-6193.',
    'We’ve received your registration for': 'Nous avons bien reçu votre inscription au programme',
    '. A NOFI instructor will contact you within two business days to confirm your placement and schedule.':
      '. Un membre de l’équipe enseignante de NOFI vous contactera d’ici deux jours ouvrables pour confirmer votre niveau et votre horaire.',
    'Back to Overview': 'Retour à l’accueil',
    'Browse programs': 'Voir les programmes',
    'What happens next': 'La suite',
    'We review your registration and reach out within two business days.': 'Nous examinons votre inscription et vous contactons d’ici deux jours ouvrables.',
    'A 20-minute placement chat with a native French instructor.': 'Un entretien de classement de 20 minutes avec un ou une enseignante francophone native.',
    'You receive your class schedule and start on': 'Vous recevez votre horaire et commencez le',
    'Prefer to talk?': 'Vous préférez parler à quelqu’un?',

    // ---- Pricing ----
    'Programs': 'Programmes',
    'Pricing': 'Tarifs',
    'Tuition:': 'Frais de scolarité :',
    'See pricing': 'Voir les tarifs',
    'from $300': 'à partir de 300 $',
    'On request': 'Sur demande',
    'PRICING • FRENCH A1, A2, B1–B2': 'TARIFS • FRANÇAIS A1, A2, B1–B2',
    'One course, three paces.': 'Un cours, trois rythmes.',
    'French A1, A2 and B1–B2 (Édito textbook for your level) in small groups of 5 students, online or in person in Ontario. Every level uses the same three packages — 24 sessions, about 40 hours — with a weekly 2-hour in-person speaking workshop. You choose the pace.':
      'Français A1, A2 et B1–B2 (manuel Édito de votre niveau) en petits groupes de 5 personnes, en ligne ou en personne en Ontario. Chaque niveau offre les trois mêmes forfaits — 24 séances, environ 40 heures — avec un atelier oral hebdomadaire de 2 heures en personne. Vous choisissez le rythme.',
    'Essentiel': 'Essentiel',
    'Intensif': 'Intensif',
    'Immersion': 'Immersion',
    'Most popular': 'Le plus populaire',
    'Learn at a relaxed pace': 'Apprendre à un rythme détendu',
    'The balanced choice': 'Le choix équilibré',
    'Finish your level in 6 weeks — ideal for TEF / immigration deadlines': 'Terminer votre niveau en 6 semaines — idéal pour les échéances du TEF ou de l’immigration',
    '$300': '300 $',
    '$400': '400 $',
    '$600': '600 $',
    'CAD · full course': 'CAD · cours complet',
    'Duration': 'Durée',
    'Pace': 'Rythme',
    'Classes (1.5 h each)': 'Cours (1 h 30 chacun)',
    'Speaking workshops (2 h, in person)': 'Ateliers oraux (2 h, en personne)',
    'Total sessions': 'Total des séances',
    'Total teaching hours': 'Total des heures d’enseignement',
    '3 months (12 weeks)': '3 mois (12 semaines)',
    '2 months (8 weeks)': '2 mois (8 semaines)',
    '6 weeks': '6 semaines',
    '1 class / week + speaking': '1 cours / semaine + atelier oral',
    '2 classes / week + speaking': '2 cours / semaine + atelier oral',
    '3 classes / week + speaking': '3 cours / semaine + atelier oral',
    '42 h': '42 h',
    'Small group: maximum 5 students': 'Petit groupe : 5 personnes au maximum',
    '1.5-hour classes, online or in person': 'Cours de 1 h 30, en ligne ou en personne',
    'Weekly 2-hour in-person speaking workshop': 'Atelier oral hebdomadaire de 2 h en personne',
    'Curriculum based on the Édito textbook for your level': 'Programme fondé sur le manuel Édito de votre niveau',
    'Sign up for Essentiel': 'S’inscrire à Essentiel',
    'Sign up for Intensif': 'S’inscrire à Intensif',
    'Sign up for Immersion': 'S’inscrire à Immersion',
    'Same course, same 24 sessions — choose your pace.': 'Même cours, mêmes 24 séances — choisissez votre rythme.',
    'Prices in CAD. No taxes added.': 'Prix en dollars canadiens. Aucune taxe ajoutée.',
    'The speaking workshop is in person — for every student.': 'L’atelier oral se fait en personne — pour tout le monde.',
    'Each package includes a mandatory weekly 2-hour in-person speaking workshop (“Atelier oral”), including for students who take their regular classes online. Same price whether your regular classes are online or in person.':
      'Chaque forfait comprend un atelier oral hebdomadaire obligatoire de 2 heures en personne, y compris pour les personnes qui suivent leurs cours réguliers en ligne. Le prix est le même, que vos cours réguliers soient en ligne ou en personne.',
    'Bring a friend, get $25 off.': 'Invitez un ami, obtenez 25 $ de rabais.',
    'You get $25 off for each friend who signs up and attends their classes. Ask your friend to enter your name in the “Referred by” field when they register.':
      'Vous obtenez 25 $ de rabais pour chaque ami qui s’inscrit et assiste à ses cours. Demandez à votre ami d’inscrire votre nom dans le champ « Recommandé par » lors de son inscription.',
    'HOW GROUPS WORK': 'FONCTIONNEMENT DES GROUPES',
    'Small groups, real conversation.': 'Petits groupes, vraies conversations.',
    'Maximum 5 students per class.': 'Au maximum 5 personnes par cours.',
    'Groups open with a minimum of 4 students.': 'Les groupes ouvrent à partir de 4 personnes inscrites.',
    'If a group doesn’t fill, the start date may move — or you can switch groups or be refunded.': 'Si un groupe n’est pas complet, la date de début peut être déplacée — ou vous pouvez changer de groupe ou être remboursé.',
    'Frequently asked questions': 'Questions fréquentes',
    'Is the speaking workshop mandatory for online students?': 'L’atelier oral est-il obligatoire pour les personnes inscrites en ligne?',
    'Yes. Every package includes a weekly 2-hour in-person speaking workshop, which is the core of our method.': 'Oui. Chaque forfait comprend un atelier oral hebdomadaire de 2 heures en personne : c’est le cœur de notre méthode.',
    'Which package should I choose?': 'Quel forfait choisir?',
    'All three cover the same course. Pick the pace that fits your schedule — Immersion if you have a deadline such as a TEF exam.': 'Les trois couvrent le même cours. Choisissez le rythme qui convient à votre horaire — Immersion si vous avez une échéance comme un examen TEF.',
    'How big are the classes?': 'Combien de personnes par groupe?',
    'Maximum 5 students. Groups open once at least 4 students are registered.': 'Au maximum 5. Les groupes ouvrent dès que 4 personnes sont inscrites.',
    'Are taxes included?': 'Les taxes sont-elles incluses?',
    'Prices are in CAD and no taxes are added.': 'Les prix sont en dollars canadiens et aucune taxe n’est ajoutée.',
    'How does the referral discount work?': 'Comment fonctionne le rabais de recommandation?',
    'You get $25 off for each friend who signs up and attends their classes.': 'Vous obtenez 25 $ de rabais pour chaque ami qui s’inscrit et assiste à ses cours.',
    'OTHER PROGRAMS': 'AUTRES PROGRAMMES',
    'C1–C2 and exam prep': 'C1–C2 et préparation aux examens',
    'A2 and B1–B2 use the same packages as A1, above. Contact us for pricing on these programs — call': 'Les niveaux A2 et B1–B2 ont les mêmes forfaits que le A1, ci-dessus. Contactez-nous pour connaître le tarif de ces programmes — appelez au',
    'Pricing on request': 'Tarif sur demande',
    'Ask about this program': 'Se renseigner sur ce programme',
    'Not sure which level is right for you?': 'Vous ne savez pas quel niveau vous convient?',
    'Book a free placement call with a native French instructor and we’ll point you to the right group.': 'Réservez un appel de classement gratuit avec un ou une enseignante francophone native et nous vous orienterons vers le bon groupe.',
    'Book a free placement call': 'Réserver un appel de classement gratuit',
    // Registration form additions
    'A1 package': 'Forfait A1',
    'Package': 'Forfait',
    'Not sure yet': 'Je ne sais pas encore',
    'Essentiel — 12 weeks, $300': 'Essentiel — 12 semaines, 300 $',
    'Intensif — 8 weeks, $400': 'Intensif — 8 semaines, 400 $',
    'Immersion — 6 weeks, $600': 'Immersion — 6 semaines, 600 $',
    'Compare packages': 'Comparer les forfaits',
    'Referred by': 'Recommandé par',
    'Name of the friend who referred you (optional)': 'Nom de l’ami qui vous a recommandé (facultatif)',

    // ---- Page titles ----
    'NOFI — Program Pricing': 'NOFI — Tarifs des programmes',
    'NOFI — A1–C2 & DELF/TCF/TEF Catalog': 'NOFI — Catalogue A1–C2 et DELF/TCF/TEF',
    'NOFI — Register for the Winter Cohort': 'NOFI — Inscription à la session d’hiver',
    'NOFI — Privacy Policy': 'NOFI — Politique de confidentialité',

    // ---- Start dates ----
    'French courses from A1 to C2 and DELF / TCF / TEF preparation, taught by native French speakers. Join us in person in Northern Ontario or live online — the first groups start January 4, 2027, with new groups every two weeks until March 15.':
      'Des cours de français de A1 à C2 et une préparation au DELF, TCF et TEF, donnés par des francophones natifs. Joignez-vous à nous en personne dans le Nord de l’Ontario ou en direct en ligne — les premiers groupes commencent le 4 janvier 2027, puis un nouveau groupe toutes les deux semaines jusqu’au 15 mars.',
    'Start dates': 'Dates de début',
    'Jan 4 → Mar 15, 2027': '4 janv. → 15 mars 2027',
    'Start on your date': 'Commencez à la date choisie',
    'Seats in each group are limited.': 'Les places dans chaque groupe sont limitées.',
    'From Jan 4': 'Dès le 4 janvier',
    'Book a 20-minute diagnostic assessment with a native French instructor before your group begins.':
      'Réservez une évaluation diagnostique de 20 minutes avec un ou une enseignante francophone native avant le début de votre groupe.',
    'Preferred start date': 'Date de début souhaitée',
    'New groups start every two weeks.': 'Un nouveau groupe commence toutes les deux semaines.',
    'January 18, 2027': '18 janvier 2027',
    'February 1, 2027': '1er février 2027',
    'February 15, 2027': '15 février 2027',
    'March 1, 2027': '1er mars 2027',
    'March 15, 2027': '15 mars 2027',
    'You receive your class schedule and start on the date you chose.': 'Vous recevez votre horaire et commencez à la date choisie.',

    // ---- Payment ----
    'How do I pay?': 'Comment payer ?',
    'Register for free first. After your placement call, we email you a secure link to pay by card through Stripe, and you get a receipt by email.':
      'Inscrivez-vous d’abord gratuitement. Après votre appel de placement, nous vous envoyons par courriel un lien sécurisé pour payer par carte avec Stripe, et vous recevez un reçu par courriel.',
    'Payments are handled by Stripe. When you pay, you enter your card details on Stripe’s secure page, not on our website, and NOFI never sees your full card number. Stripe shares the payment amount, your name and email with us so we can match your payment. Stripe may store this data outside Canada.':
      'Les paiements sont traités par Stripe. Quand vous payez, vous entrez vos informations de carte sur la page sécurisée de Stripe, et non sur notre site; NOFI ne voit jamais votre numéro de carte complet. Stripe nous transmet le montant payé, votre nom et votre courriel pour que nous puissions associer votre paiement. Stripe peut conserver ces données à l’extérieur du Canada.',

    // ---- Privacy ----
    'Privacy Policy': 'Politique de confidentialité',
    'How we use your information:': 'Comment nous utilisons vos renseignements :',
    'PRIVACY POLICY': 'POLITIQUE DE CONFIDENTIALITÉ',
    'Your information, handled with care.': 'Vos renseignements, traités avec soin.',
    'This page explains what personal information the Northern Ontario French Institute (NOFI) collects, why, where it is kept, and the choices you have.':
      'Cette page explique quels renseignements personnels l’Institut français du Nord de l’Ontario (NOFI) recueille, pourquoi, où ils sont conservés et quels sont vos choix.',
    'Last updated: December 11, 2026': 'Dernière mise à jour : 11 décembre 2026',
    'What we collect': 'Ce que nous recueillons',
    'When you fill in the registration form, we collect the details you type in:': 'Lorsque vous remplissez le formulaire d’inscription, nous recueillons les renseignements que vous saisissez :',
    'Your name, email address and phone number.': 'Votre nom, votre adresse courriel et votre numéro de téléphone.',
    'Your city or town.': 'Votre ville.',
    'The program, package, level, class format and schedule you choose.': 'Le programme, le forfait, le niveau, le format de cours et l’horaire que vous choisissez.',
    'Your learning goals, who referred you, and any notes you add.': 'Vos objectifs d’apprentissage, la personne qui vous a recommandé et les notes que vous ajoutez.',
    'The language you used on the site (English or French), and the date and time you registered.': 'La langue utilisée sur le site (anglais ou français), ainsi que la date et l’heure de votre inscription.',
    'Please do not put sensitive details such as health information in the notes unless you want us to know them, for example to arrange accessibility support.':
      'Veuillez ne pas inscrire de renseignements sensibles, comme des renseignements sur la santé, dans les notes, sauf si vous souhaitez nous en informer, par exemple pour organiser des mesures d’accessibilité.',
    'Why we collect it': 'Pourquoi nous les recueillons',
    'To contact you about your registration, placement and payment.': 'Pour communiquer avec vous au sujet de votre inscription, de votre classement et du paiement.',
    'To place you in the right class and plan our groups.': 'Pour vous placer dans le bon cours et planifier nos groupes.',
    'To send you a confirmation email and class information.': 'Pour vous envoyer un courriel de confirmation et des renseignements sur les cours.',
    'We do not sell or rent your information, and we do not use it for advertising.': 'Nous ne vendons ni ne louons vos renseignements, et nous ne les utilisons pas à des fins publicitaires.',
    'Where it is kept': 'Où ils sont conservés',
    'Registrations are saved in a private Google Sheet in NOFI’s Google account, and our emails are sent with Gmail. Only NOFI staff can see them. Google may store this data on servers outside Canada.':
      'Les inscriptions sont enregistrées dans une feuille Google privée du compte Google de NOFI, et nos courriels sont envoyés avec Gmail. Seul le personnel de NOFI peut les consulter. Google peut conserver ces données sur des serveurs situés à l’extérieur du Canada.',
    'The website is hosted by Vercel. Like most websites, its servers keep short-lived technical logs (such as IP address and browser type) to keep the site running and secure.':
      'Le site est hébergé par Vercel. Comme la plupart des sites Web, ses serveurs conservent brièvement des journaux techniques (comme l’adresse IP et le type de navigateur) pour assurer le bon fonctionnement et la sécurité du site.',
    'Cookies and tracking': 'Témoins et suivi',
    'We do not use advertising or analytics cookies. Your browser only remembers your language choice (English or French) and whether a page’s opening animation has already played.':
      'Nous n’utilisons aucun témoin publicitaire ou analytique. Votre navigateur retient seulement votre choix de langue (anglais ou français) et si l’animation d’ouverture d’une page a déjà été jouée.',
    'The site loads its fonts from Google Fonts and its styles from Tailwind’s servers, so those services receive your IP address when a page opens.':
      'Le site charge ses polices depuis Google Fonts et ses styles depuis les serveurs de Tailwind; ces services reçoivent donc votre adresse IP à l’ouverture d’une page.',
    'How long we keep it': 'Durée de conservation',
    'We keep your registration only as long as we need it to run your classes and keep basic records, then we delete it. You can ask us to delete it sooner at any time.':
      'Nous conservons votre inscription seulement le temps nécessaire pour offrir vos cours et tenir des dossiers de base, puis nous la supprimons. Vous pouvez nous demander de la supprimer plus tôt en tout temps.',
    'Your choices': 'Vos choix',
    'Under Canadian privacy law (PIPEDA), you can ask to see the information we hold about you, correct it, or have it deleted. You can also withdraw your consent to be contacted. Just email or call us and we will reply within 30 days.':
      'En vertu de la loi canadienne sur la protection des renseignements personnels (LPRPDE), vous pouvez demander à consulter les renseignements que nous détenons à votre sujet, à les corriger ou à les faire supprimer. Vous pouvez aussi retirer votre consentement à être contacté. Écrivez-nous ou appelez-nous, et nous vous répondrons dans un délai de 30 jours.',
    'If you are not satisfied with our answer, you can contact the Office of the Privacy Commissioner of Canada at priv.gc.ca.':
      'Si notre réponse ne vous satisfait pas, vous pouvez communiquer avec le Commissariat à la protection de la vie privée du Canada à priv.gc.ca.',
    'Contact us': 'Nous joindre',
    'Questions about your privacy? Reach the NOFI team:': 'Des questions sur votre vie privée? Écrivez à l’équipe NOFI :'
  };

  // Text that is built by page scripts with a number in it.
  var PATTERNS = [
    [/^Showing (\d+) programs?$/, function (m) { return 'Affichage de ' + m[1] + (m[1] === '1' ? ' programme' : ' programmes'); }]
  ];

  var ATTRS = ['placeholder', 'alt', 'aria-label', 'label', 'title'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  var STORE_KEY = 'nofi-lang';

  var textState = new WeakMap(); // text node -> { en, fr }
  var attrState = new WeakMap(); // element -> { attr: { en, fr } }
  var lang = 'en';

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function toFrench(en) {
    var key = norm(en);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(FR, key)) return FR[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = key.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  // Keep the original leading/trailing spaces so inline text still flows.
  function wrap(original, replacement) {
    var lead = original.match(/^\s*/)[0];
    var trail = original.match(/\s*$/)[0];
    return lead + replacement + trail;
  }

  function isIcon(el) {
    return el && el.classList && el.classList.contains('material-symbols-outlined');
  }

  function applyText(node) {
    var parent = node.parentNode;
    if (!parent || SKIP[parent.nodeName] || isIcon(parent)) return;
    var st = textState.get(node);
    var current = node.nodeValue;
    var en = st && (current === st.fr || current === st.en) ? st.en : current;
    if (lang === 'fr') {
      var fr = toFrench(en);
      if (fr == null) { textState.set(node, { en: en, fr: null }); return; }
      var out = wrap(en, fr);
      textState.set(node, { en: en, fr: out });
      if (current !== out) node.nodeValue = out;
    } else if (st && current !== en) {
      node.nodeValue = en;
    }
  }

  function applyAttrs(el) {
    var states = attrState.get(el) || {};
    ATTRS.forEach(function (name) {
      if (!el.hasAttribute(name)) return;
      var current = el.getAttribute(name);
      var st = states[name];
      var en = st && (current === st.fr || current === st.en) ? st.en : current;
      var fr = toFrench(en);
      states[name] = { en: en, fr: fr };
      var want = lang === 'fr' && fr != null ? fr : en;
      if (current !== want) el.setAttribute(name, want);
    });
    attrState.set(el, states);
  }

  function walk(root) {
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    applyAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && (SKIP[n.nodeName] || isIcon(n))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) applyText(n); else applyAttrs(n);
    }
  }

  var titleEn = document.title;

  function updateButtons() {
    document.querySelectorAll('[aria-label="Language switch"], [aria-label="' + FR['Language switch'] + '"]').forEach(function (group) {
      group.querySelectorAll('button').forEach(function (btn) {
        var code = btn.getAttribute('data-lang') || norm(btn.textContent).toLowerCase();
        btn.setAttribute('data-lang', code);
        var on = code === lang;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('bg-light-primary', on);
        btn.classList.toggle('text-light-on-primary', on);
        btn.classList.toggle('text-light-on-surface-variant', !on);
        btn.classList.toggle('hover:text-light-primary', !on);
      });
    });
  }

  function setLang(next, remember) {
    lang = next === 'fr' ? 'fr' : 'en';
    document.documentElement.lang = lang;
    document.title = lang === 'fr' ? (FR[norm(titleEn)] || titleEn) : titleEn;
    walk(document.body);
    updateButtons();
    if (remember) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* storage blocked: fine */ }
    }
  }

  // Translate text that page scripts change later (filter counts, form messages…).
  new MutationObserver(function (records) {
    if (lang !== 'fr') return;
    records.forEach(function (r) {
      if (r.type === 'characterData') applyText(r.target);
      else if (r.type === 'attributes') applyAttrs(r.target);
      else r.addedNodes.forEach(walk);
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button[data-lang]');
    if (btn) setLang(btn.getAttribute('data-lang'), true);
  });

  // Start-up language: ?lang= in the URL, then the saved choice, else English.
  var start = new URLSearchParams(window.location.search).get('lang');
  if (start !== 'fr' && start !== 'en') {
    try { start = localStorage.getItem(STORE_KEY); } catch (e) { start = null; }
  }
  updateButtons();
  setLang(start === 'fr' ? 'fr' : 'en', false);
})();
