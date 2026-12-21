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
    '— new groups every two weeks until March 15. In person in Sault Ste. Marie & live online.':
      '— un nouveau groupe toutes les deux semaines jusqu’au 15 mars. En personne à Sault-Sainte-Marie et en direct en ligne.',
    'NOFI — Northern Ontario French Institute': 'NOFI — Institut français du Nord de l’Ontario',
    'Primary': 'Navigation principale',
    'Overview': 'Accueil',
    'Programs & Fees': 'Programmes et frais',
    'Registration': 'Inscription',
    'Language switch': 'Choix de la langue',
    'Register now': 'Inscrivez-vous',
    'Site menu': 'Menu du site',
    'Open menu': 'Ouvrir le menu',
    'Close menu': 'Fermer le menu',
    'In-person classes': 'Cours en personne',
    'Sault Ste. Marie Public Library — North Branch': 'Bibliothèque publique de Sault-Sainte-Marie — succursale Nord',
    'Get directions': 'Itinéraire',
    'Where: Sault Ste. Marie Public Library — North Branch, 232 Northern Ave E.': 'Lieu : Bibliothèque publique de Sault-Sainte-Marie — succursale Nord, 232 Northern Ave E.',
    'Northern Ontario French Institute — La langue, La culture, L’avenir. Standard A1–C2 classes and DELF/TCF/TEF preparation in person and online.':
      'Institut français du Nord de l’Ontario — La langue, la culture, l’avenir. Cours réguliers de A1 à C2 et préparation au DELF, TCF et TEF, en personne et en ligne.',
    'Contact, Office & Socials': 'Contact, bureau et réseaux sociaux',
    '[OFFICE STREET ADDRESS, NORTHERN ONTARIO] • [MAP LINK]': '[ADRESSE DU BUREAU, NORD DE L’ONTARIO] • [LIEN VERS LA CARTE]',
    'Scan to register for NOFI': 'Balayez pour vous inscrire à NOFI',
    'Scan to Register': 'Balayez pour vous inscrire',
    'Opens Registration Form': 'Ouvre le formulaire d’inscription',

    // ---- Home ----
    'NORTHERN ONTARIO FRENCH INSTITUTE • WINTER COHORT': 'INSTITUT FRANÇAIS DU NORD DE L’ONTARIO • SESSION D’HIVER',
    'French courses from A1 to C2 and DELF / TCF / TEF preparation, taught by native French speakers. Join us in person in Sault Ste. Marie or live online — classes begin January 4, 2027.':
      'Des cours de français de A1 à C2 et une préparation au DELF, TCF et TEF, donnés par des francophones natifs. Joignez-vous à nous en personne à Sault-Sainte-Marie ou en direct en ligne — les cours commencent le 4 janvier 2027.',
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
    'Small groups led by native French speakers, at the Sault Ste. Marie Public Library (North Branch) or live online — the same curriculum either way.':
      'De petits groupes animés par des francophones natifs, à la Bibliothèque publique de Sault-Sainte-Marie (succursale Nord) ou en direct en ligne — le même programme dans les deux cas.',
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
    'Public Library, North Branch — Sault Ste. Marie': 'Bibliothèque publique, succursale Nord — Sault-Sainte-Marie',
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
    'French A1, A2 and B1–B2 (Édito textbook for your level) in small groups of 5 students, online or in person in Sault Ste. Marie. Every level uses the same three packages — 24 sessions, about 40 hours — with a weekly 2-hour in-person speaking workshop. You choose the pace.':
      'Français A1, A2 et B1–B2 (manuel Édito de votre niveau) en petits groupes de 5 personnes, en ligne ou en personne à Sault-Sainte-Marie. Chaque niveau offre les trois mêmes forfaits — 24 séances, environ 40 heures — avec un atelier oral hebdomadaire de 2 heures en personne. Vous choisissez le rythme.',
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
    'French courses from A1 to C2 and DELF / TCF / TEF preparation, taught by native French speakers. Join us in person in Sault Ste. Marie or live online — the first groups start January 4, 2027, with new groups every two weeks until March 15.':
      'Des cours de français de A1 à C2 et une préparation au DELF, TCF et TEF, donnés par des francophones natifs. Joignez-vous à nous en personne à Sault-Sainte-Marie ou en direct en ligne — les premiers groupes commencent le 4 janvier 2027, puis un nouveau groupe toutes les deux semaines jusqu’au 15 mars.',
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
    'Questions about your privacy? Reach the NOFI team:': 'Des questions sur votre vie privée? Écrivez à l’équipe NOFI :',

    // ---- Practice exams (nofi-exams/) ----
    'Practice exams': 'Examens',
    'Try a free practice exam': 'Essayer un examen d’entraînement gratuit',
    'NOFI EXAM CENTRE': 'CENTRE D’EXAMENS NOFI',
    'Practise like it’s exam day.': 'Entraînez-vous comme le jour de l’examen.',
    'Mock exams for DELF A1, DELF A2, TCF Canada and TEF Canada, plus your NOFI A1 and A2 assignments and exams. Every test covers listening, reading, writing and speaking, and every section is timed.':
      'Des examens blancs du DELF A1, du DELF A2, du TCF Canada et du TEF Canada, ainsi que vos devoirs et examens NOFI A1 et A2. Chaque test couvre la compréhension orale, la compréhension écrite, la production écrite et la production orale, et chaque épreuve est chronométrée.',
    'How it works': 'Comment ça marche',
    'The timer starts when you press Start and keeps running if you leave the page. When it reaches zero, your answers are handed in.':
      'Le chronomètre démarre quand vous appuyez sur Commencer et continue si vous quittez la page. À zéro, vos réponses sont remises automatiquement.',
    'Listening recordings are read aloud by your browser’s French voice. As in the real exams, DELF and NOFI recordings play twice, TCF and TEF recordings once.':
      'Les enregistrements sont lus par la voix française de votre navigateur. Comme aux vrais examens, ceux du DELF et de NOFI s’écoutent deux fois, ceux du TCF et du TEF une seule fois.',
    'Listening and reading are marked for you. For writing and speaking, you score yourself with the examiner’s rubric and compare with a model answer.':
      'La compréhension orale et écrite sont corrigées automatiquement. Pour la production écrite et orale, vous vous notez avec la grille de l’examinateur et comparez avec un modèle de réponse.',
    'Your answers and scores stay on this device. Nothing is sent to NOFI.': 'Vos réponses et vos notes restent sur cet appareil. Rien n’est envoyé à NOFI.',
    'OFFICIAL EXAM PRACTICE': 'ENTRAÎNEMENT AUX EXAMENS OFFICIELS',
    'DELF, TCF and TEF mock exams': 'Examens blancs DELF, TCF et TEF',
    'Timed practice in the format of the real exam, with the four skills scored the way the examiners do it.':
      'Un entraînement chronométré au format du vrai examen, avec les quatre compétences notées comme le font les examinateurs.',
    'NOFI COURSE WORK': 'TRAVAUX DES COURS NOFI',
    'NOFI A1 and A2 assignments and exams': 'Devoirs et examens NOFI A1 et A2',
    'The assignments and end-of-level exams from your NOFI course. Each one tests all four skills.':
      'Les devoirs et les examens de fin de niveau de votre cours NOFI. Chacun évalue les quatre compétences.',
    'Assignment': 'Devoir',
    'Final exam': 'Examen final',
    'Mock exam': 'Examen blanc',
    'ASSIGNMENT': 'DEVOIR',
    'FINAL EXAM': 'EXAMEN FINAL',
    'MOCK EXAM': 'EXAMEN BLANC',
    'Exam centre': 'Centre d’examens',
    'Breadcrumb': 'Fil d’Ariane',
    'Listening': 'Compréhension orale',
    'Reading': 'Compréhension écrite',
    'Writing': 'Production écrite',
    'Speaking': 'Production orale',
    'Not started': 'Pas commencé',
    'In progress': 'En cours',
    'Score it': 'À noter',
    'Passed': 'Réussi',
    'Not yet': 'Pas encore',
    'Not passed yet': 'Pas encore réussi',
    'question': 'question',
    'questions': 'questions',
    'task': 'tâche',
    'tasks': 'tâches',
    'Your total': 'Votre total',
    'Finish all four skills to see your total. You can take them in any order.': 'Terminez les quatre compétences pour voir votre total. Vous pouvez les faire dans l’ordre de votre choix.',
    'You reached the pass mark: at least 50 out of 100, and at least 5 out of 25 in every skill.': 'Vous avez atteint la note de passage : au moins 50 sur 100, et au moins 5 sur 25 dans chaque compétence.',
    'You need 50 out of 100 to pass.': 'Il faut 50 sur 100 pour réussir.',
    'You need at least 5 out of 25 in every skill, and 50 out of 100 overall.': 'Il faut au moins 5 sur 25 dans chaque compétence, et 50 sur 100 au total.',
    'Look at your weakest skill and try it again.': 'Repérez votre compétence la plus faible et refaites-la.',
    'Well done — you reached the NOFI pass mark of 60%.': 'Bravo — vous avez atteint la note de passage NOFI de 60 %.',
    'The NOFI pass mark is 60%. Review the answers and try the weakest skill again.': 'La note de passage NOFI est de 60 %. Relisez les corrigés et refaites la compétence la plus faible.',
    'This is a practice score, not an official NCLC / CLB result. Aim for 70% or more in every skill before your exam date.':
      'Ceci est une note d’entraînement, pas un résultat NCLC officiel. Visez 70 % ou plus dans chaque compétence avant la date de votre examen.',
    'Clear my scores for this test': 'Effacer mes résultats pour ce test',
    'Time': 'Durée',
    'Questions': 'Questions',
    'Tasks': 'Tâches',
    'Points': 'Points',
    'Instructions': 'Consignes',
    'You have another section running:': 'Une autre épreuve est en cours :',
    '. Starting this one hands that one in.': '. Si vous commencez celle-ci, l’autre sera remise.',
    'Start — the timer begins': 'Commencer — le chronomètre démarre',
    'Back to the test': 'Retour au test',
    'Turn your sound on. Each recording is read by your browser’s French voice and can be played twice.':
      'Activez le son. Chaque enregistrement est lu par la voix française de votre navigateur et peut être écouté deux fois.',
    'Turn your sound on. Each recording is read by your browser’s French voice and plays only once, as in the real test.':
      'Activez le son. Chaque enregistrement est lu par la voix française de votre navigateur et ne s’écoute qu’une fois, comme au vrai test.',
    'This browser can’t read the recordings aloud. Try Chrome, Edge or Safari; until then you can read the script instead.':
      'Ce navigateur ne peut pas lire les enregistrements. Essayez Chrome, Edge ou Safari ; en attendant, vous pouvez lire la transcription.',
    'You can record yourself for each task and listen back. Your browser will ask to use the microphone. Recordings stay on this device and disappear when you close the page.':
      'Vous pouvez vous enregistrer pour chaque tâche et vous réécouter. Votre navigateur demandera l’accès au micro. Les enregistrements restent sur cet appareil et disparaissent quand vous fermez la page.',
    'Type your answers in the boxes. A word counter shows how close you are to the length asked for.':
      'Tapez vos réponses dans les cases. Un compteur de mots indique si vous atteignez la longueur demandée.',
    'Part': 'Partie',
    'Task': 'Tâche',
    'Play the recording': 'Écouter l’enregistrement',
    'Play again': 'Réécouter',
    'Playing…': 'Lecture…',
    'No plays left': 'Plus d’écoute',
    'Plays left:': 'Écoutes restantes :',
    'Read the script': 'Lire la transcription',
    'Your browser didn’t play any sound, so your play was not used. Check that your sound is on and try again, or read the script below.':
      'Votre navigateur n’a joué aucun son, donc cette écoute n’a pas été comptée. Vérifiez que le son est activé et réessayez, ou lisez la transcription ci-dessous.',
    'Hand in this section': 'Remettre cette épreuve',
    'Leave — the timer keeps running': 'Quitter — le chronomètre continue',
    'Your answer': 'Votre réponse',
    'Write your answer here': 'Écrivez votre réponse ici',
    'Words:': 'Mots :',
    'at least': 'au moins',
    'Record my answer': 'Enregistrer ma réponse',
    'Record again': 'Recommencer l’enregistrement',
    'Stop recording': 'Arrêter l’enregistrement',
    'Microphone blocked': 'Micro bloqué',
    'This browser can’t record. Answer out loud, and time yourself with the clock above.': 'Ce navigateur ne peut pas enregistrer. Répondez à voix haute et chronométrez-vous avec l’horloge ci-dessus.',
    'I answered this task': 'J’ai fait cette tâche',
    'Time is up — your answers were handed in.': 'Le temps est écoulé — vos réponses ont été remises.',
    'STEP 2 OF 2': 'ÉTAPE 2 SUR 2',
    'Score yourself like an examiner': 'Notez-vous comme un examinateur',
    'Compare your answers with the model answers, then give yourself a mark for each line of the rubric. Be strict — examiners are. Your teacher at NOFI can also mark these with you.':
      'Comparez vos réponses aux modèles, puis donnez-vous une note pour chaque ligne de la grille. Soyez sévère — les examinateurs le sont. Votre professeur NOFI peut aussi les corriger avec vous.',
    'No answer': 'Pas de réponse',
    'Your recording': 'Votre enregistrement',
    'You answered this task out loud.': 'Vous avez fait cette tâche à voix haute.',
    'You skipped this task.': 'Vous avez sauté cette tâche.',
    'See a model answer': 'Voir un modèle de réponse',
    'Rubric': 'Grille d’évaluation',
    'Your mark:': 'Votre note :',
    'Save my score': 'Enregistrer ma note',
    'Give a mark for every line of the rubric.': 'Donnez une note pour chaque ligne de la grille.',
    'Correct': 'Bonne réponse',
    'Wrong': 'Mauvaise réponse',
    'Your answer:': 'Votre réponse :',
    'Correct answer:': 'Bonne réponse :',
    'HANDED IN': 'REMIS',
    'HANDED IN WHEN TIME RAN OUT': 'REMIS À LA FIN DU TEMPS',
    'Your score': 'Votre note',
    'correct answers': 'bonnes réponses',
    'Self-assessed with the rubric.': 'Autoévaluation avec la grille.',
    'Next:': 'Suivant :',
    'See my total': 'Voir mon total',
    'Try this section again': 'Refaire cette épreuve',
    'Review': 'Corrigé',
    'Your rubric': 'Votre grille',
    'The practice exams need JavaScript. Please turn it on, or call NOFI at (226) 977-6193.': 'Les examens d’entraînement ont besoin de JavaScript. Activez-le ou appelez NOFI au (226) 977-6193.',
    // Exam centre: tracks and tests
    'The first official French diploma. Four skills, each out of 25 — you pass with 50 out of 100.': 'Le premier diplôme officiel de français. Quatre compétences notées sur 25 — on réussit avec 50 sur 100.',
    'Everyday French: past events, plans and simple exchanges. Each skill out of 25; pass with 50 out of 100.': 'Le français du quotidien : raconter, faire des projets, échanger simplement. Chaque compétence sur 25 ; réussite à 50 sur 100.',
    'For Canadian immigration and citizenship. Questions get harder as you go; aim for CLB 7 (B2) in every skill.': 'Pour l’immigration et la citoyenneté canadiennes. Les questions sont de plus en plus difficiles ; visez NCLC 7 (B2) dans chaque compétence.',
    'Accepted for Express Entry and citizenship. Oral simulations and a two-part writing paper; aim for CLB 7+.': 'Accepté pour Entrée express et la citoyenneté. Simulations orales et une épreuve écrite en deux parties ; visez NCLC 7 et plus.',
    'Discovery: greetings, family, home and daily life. Three unit assignments and the end-of-level exam.': 'Découverte : salutations, famille, maison et vie quotidienne. Trois devoirs d’unité et l’examen de fin de niveau.',
    'Elementary: telling past events, making plans, work and health. Three unit assignments and the end-of-level exam.': 'Élémentaire : raconter au passé, faire des projets, le travail et la santé. Trois devoirs d’unité et l’examen de fin de niveau.',
    'DELF A1 — Mock exam 1': 'DELF A1 — Examen blanc 1',
    'DELF A2 — Mock exam 1': 'DELF A2 — Examen blanc 1',
    'TCF Canada — Practice test 1': 'TCF Canada — Test d’entraînement 1',
    'TEF Canada — Practice test 1': 'TEF Canada — Test d’entraînement 1',
    'NOFI A1 — Final exam': 'NOFI A1 — Examen final',
    'NOFI A2 — Final exam': 'NOFI A2 — Examen final',
    'Assignment 1 — Bonjour ! Se présenter': 'Devoir 1 — Bonjour ! Se présenter',
    'Assignment 2 — Ma famille et ma maison': 'Devoir 2 — Ma famille et ma maison',
    'Assignment 3 — Ma journée': 'Devoir 3 — Ma journée',
    'Assignment 1 — Souvenirs': 'Devoir 1 — Souvenirs',
    'Assignment 2 — Voyages et projets': 'Devoir 2 — Voyages et projets',
    'Assignment 3 — Travail et santé': 'Devoir 3 — Travail et santé',
    'A full DELF A1 mock exam: 1 h 20 min of written papers plus the oral. To pass you need 50 out of 100, with at least 5 out of 25 in every skill.':
      'Un examen blanc complet du DELF A1 : 1 h 20 d’épreuves écrites, plus l’oral. Pour réussir, il faut 50 sur 100, avec au moins 5 sur 25 dans chaque compétence.',
    'A full DELF A2 mock exam: 1 h 40 min of written papers plus the oral. To pass you need 50 out of 100, with at least 5 out of 25 in every skill.':
      'Un examen blanc complet du DELF A2 : 1 h 40 d’épreuves écrites, plus l’oral. Pour réussir, il faut 50 sur 100, avec au moins 5 sur 25 dans chaque compétence.',
    'A TCF Canada practice test. Writing and speaking follow the real format and timing. Listening and reading are 10-question practice sets, timed at the official pace (the real papers have 39 questions each).':
      'Un test d’entraînement au TCF Canada. L’écrit et l’oral suivent le vrai format et la vraie durée. La compréhension orale et écrite sont des séries de 10 questions, chronométrées au rythme officiel (le vrai test en compte 39 par épreuve).',
    'A TEF Canada practice test. Writing and speaking follow the real format and timing. Listening and reading are 10-question practice sets, timed at the official pace (the real papers have 40 questions each).':
      'Un test d’entraînement au TEF Canada. L’écrit et l’oral suivent le vrai format et la vraie durée. La compréhension orale et écrite sont des séries de 10 questions, chronométrées au rythme officiel (le vrai test en compte 40 par épreuve).',
    'Official paper: 39 questions in 35 minutes. This practice set: 10 questions in 10 minutes.': 'Épreuve officielle : 39 questions en 35 minutes. Cette série : 10 questions en 10 minutes.',
    'Official paper: 39 questions in 60 minutes. This practice set: 10 questions in 15 minutes.': 'Épreuve officielle : 39 questions en 60 minutes. Cette série : 10 questions en 15 minutes.',
    'Official paper: 40 questions in 40 minutes. This practice set: 10 questions in 10 minutes.': 'Épreuve officielle : 40 questions en 40 minutes. Cette série : 10 questions en 10 minutes.',
    'Official paper: 40 questions in 60 minutes. This practice set: 10 questions in 15 minutes.': 'Épreuve officielle : 40 questions en 60 minutes. Cette série : 10 questions en 15 minutes.',
    'The end-of-level exam for NOFI A1. It covers units 1 to 3 and all four skills, each out of 25. You pass with 60 out of 100.':
      'L’examen de fin de niveau NOFI A1. Il porte sur les unités 1 à 3 et les quatre compétences, chacune sur 25. On réussit avec 60 sur 100.',
    'The end-of-level exam for NOFI A2. It covers units 1 to 3 and all four skills, each out of 25. You pass with 60 out of 100.':
      'L’examen de fin de niveau NOFI A2. Il porte sur les unités 1 à 3 et les quatre compétences, chacune sur 25. On réussit avec 60 sur 100.',
    'Unit 1: greetings, introducing yourself, numbers, countries and nationalities. About 40 minutes.': 'Unité 1 : salutations, se présenter, les nombres, les pays et les nationalités. Environ 40 minutes.',
    'Unit 2: family members, possessive adjectives, describing your home, il y a. About 40 minutes.': 'Unité 2 : la famille, les adjectifs possessifs, décrire son logement, il y a. Environ 40 minutes.',
    'Unit 3: telling the time, daily routine and reflexive verbs, food and meals. About 40 minutes.': 'Unité 3 : l’heure, la routine et les verbes pronominaux, les aliments et les repas. Environ 40 minutes.',
    'Unit 1: passé composé with avoir and être, the imparfait for description, time expressions. About 40 minutes.': 'Unité 1 : le passé composé avec avoir et être, l’imparfait pour décrire, les expressions de temps. Environ 40 minutes.',
    'Unit 2: futur proche and futur simple, transport, booking a trip, asking for information. About 40 minutes.': 'Unité 2 : le futur proche et le futur simple, les transports, réserver un voyage, demander des informations. Environ 40 minutes.',
    'Unit 3: jobs and the workplace, a job interview, the body and health, giving advice (il faut, devoir). About 40 minutes.': 'Unité 3 : les métiers et le travail, l’entrevue d’embauche, le corps et la santé, donner des conseils (il faut, devoir). Environ 40 minutes.',
    // Rubric lines
    'Did what the task asks (topic, reader, length)': 'Respecte la consigne (sujet, destinataire, longueur)',
    'Gives the information asked for, clearly': 'Donne clairement les informations demandées',
    'Vocabulary: right words for the situation': 'Vocabulaire : mots adaptés à la situation',
    'Grammar: simple sentences, verbs in the present': 'Grammaire : phrases simples, verbes au présent',
    'Spelling, punctuation, greeting and closing': 'Orthographe, ponctuation, formules d’ouverture et de fin',
    'Tells events or describes clearly, in a logical order': 'Raconte ou décrit clairement, dans un ordre logique',
    'Vocabulary: varied and suited to the topic': 'Vocabulaire : varié et adapté au sujet',
    'Grammar: present, passé composé, futur proche': 'Grammaire : présent, passé composé, futur proche',
    'Linking words, spelling and punctuation': 'Mots de liaison, orthographe et ponctuation',
    'Did what each task asks (type of text, reader, length)': 'Respecte chaque consigne (type de texte, destinataire, longueur)',
    'Ideas are clear, developed and well organised': 'Idées claires, développées et bien organisées',
    'Vocabulary: range and precision': 'Vocabulaire : étendue et précision',
    'Grammar: range and accuracy of structures': 'Grammaire : variété et justesse des structures',
    'Introduced myself and answered the questions': 'Je me suis présenté(e) et j’ai répondu aux questions',
    'Asked questions correctly': 'J’ai posé des questions correctement',
    'Handled the role-play (greet, ask, pay, thank)': 'J’ai réussi le jeu de rôle (saluer, demander, payer, remercier)',
    'Vocabulary and grammar': 'Vocabulaire et grammaire',
    'Pronunciation: easy to understand': 'Prononciation : facile à comprendre',
    'Talked about myself, my habits and my tastes': 'J’ai parlé de moi, de mes habitudes et de mes goûts',
    'Described or told something in simple linked sentences': 'J’ai décrit ou raconté avec des phrases simples et liées',
    'Handled the role-play and kept the conversation going': 'J’ai réussi le jeu de rôle et fait vivre la conversation',
    'Pronunciation and fluency': 'Prononciation et aisance',
    'Did what each task asks': 'J’ai respecté chaque consigne',
    'Ideas are developed, with examples': 'Idées développées, avec des exemples',
    'Interaction: asked questions, reacted, kept it going': 'Interaction : j’ai posé des questions, réagi, relancé',
    'Vocabulary and grammar: range and accuracy': 'Vocabulaire et grammaire : variété et justesse',
    'Did what the task asks (topic, length)': 'Respecte la consigne (sujet, longueur)',
    'Vocabulary from this unit': 'Vocabulaire de l’unité',
    'Grammar from this unit': 'Grammaire de l’unité',
    'Spelling and punctuation': 'Orthographe et ponctuation',
    'Did what the task asks and spoke for the whole time': 'J’ai respecté la consigne et parlé pendant tout le temps',
    // ---- Book exams (nofi-exams/content/book.js) ----
    'The book’s four A2 mock exams with their original recordings.': 'Les quatre examens blancs A2 du livre, avec leurs enregistrements originaux.',
    'The book’s four B1 mock exams with their original recordings.': 'Les quatre examens blancs B1 du livre, avec leurs enregistrements originaux.',
    'Did what the task asks (type of text, reader, 160 words)': 'Respecte la consigne (type de texte, destinataire, 160 mots)',
    'Gives and explains my opinion clearly, with examples': 'Donne et explique clairement mon opinion, avec des exemples',
    'Organised text with linking words': 'Texte organisé, avec des mots de liaison',
    'Vocabulary: range and accuracy': 'Vocabulaire : variété et justesse',
    'Grammar: range and accuracy': 'Grammaire : variété et justesse',
    'Talked about myself, my experiences and my plans': 'J’ai parlé de moi, de mes expériences et de mes projets',
    'Handled the situation in the role-play': 'J’ai géré la situation du jeu de rôle',
    'Presented the topic and defended a clear point of view': 'J’ai présenté le thème et défendu un point de vue clair',
    'Mock exam 1 from the DELF A2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 1 du livre DELF A2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 2 from the DELF A2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 2 du livre DELF A2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 3 from the DELF A2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 3 du livre DELF A2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 4 from the DELF A2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 4 du livre DELF A2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 1 from the DELF B1 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 1 du livre DELF B1 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 2 from the DELF B1 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 2 du livre DELF B1 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 3 from the DELF B1 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 3 du livre DELF B1 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 4 from the DELF B1 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 4 du livre DELF B1 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'FROM THE DELF BOOKS': 'TIRÉ DES LIVRES DELF',
    'Book mock exams with the original recordings': 'Les examens blancs du livre, avec les enregistrements originaux',
    'The mock exams of the DELF junior/scolaire and tout public books, from A1 to B2. You see the book’s pages, hear its recordings and fill in an answer sheet against the clock.': 'Les examens blancs des livres DELF junior/scolaire et tout public, du A1 au B2. Vous voyez les pages du livre, vous écoutez ses enregistrements et vous remplissez une feuille de réponses en temps limité.',
    'The book exams use the book’s original recordings. The other tests are read aloud by your browser’s French voice: DELF and NOFI recordings play twice, TCF and TEF recordings once.': 'Les examens du livre utilisent ses enregistrements originaux. Les autres tests sont lus par la voix française de votre navigateur : deux écoutes au DELF et à NOFI, une seule au TCF et au TEF.',
    'Book activities': 'Activités du livre',
    'Practice': 'Entraînement',
    'recording': 'enregistrement',
    'recordings': 'enregistrements',
    'page': 'page',
    'pages': 'pages',
    'Back to the activities': 'Retour aux activités',
    'How to use these pages': 'Comment utiliser ces pages',
    'Pause': 'Pause',
    'Resume': 'Reprendre',
    'Loading…': 'Chargement…',
    'The recording stopped. Check your connection; you can play it again if you have plays left.': 'L’enregistrement s’est arrêté. Vérifiez votre connexion ; vous pouvez le relancer s’il vous reste des écoutes.',
    'The recording could not be loaded. Check your connection and try again — your play was not used.': 'L’enregistrement n’a pas pu être chargé. Vérifiez votre connexion et réessayez — votre écoute n’a pas été comptée.',
    'Turn your sound on. You hear the book’s original recording. It plays once and already contains the pauses and repeats of the real exam; you can pause it.': 'Activez le son. Vous entendez l’enregistrement original du livre. Il passe une fois et contient déjà les pauses et les deux écoutes du vrai examen ; vous pouvez le mettre en pause.',
    'Turn your sound on. You hear the book’s original recordings, and you can play each one twice.': 'Activez le son. Vous entendez les enregistrements originaux du livre, et vous pouvez écouter chacun deux fois.',
    'Your answers': 'Vos réponses',
    'This book has no answer key for this section. Check each answer against the transcript, count the points you earned in each exercise, and enter them below. Your teacher at NOFI can check them with you.': 'Ce livre n’a pas de corrigé pour cette épreuve. Vérifiez chaque réponse avec la transcription, comptez vos points dans chaque exercice et notez-les ci-dessous. Votre professeur NOFI peut les vérifier avec vous.',
    'This book has no answer key for this section. Check each answer against the texts on the exam pages, count the points you earned in each exercise, and enter them below. Your teacher at NOFI can check them with you.': 'Ce livre n’a pas de corrigé pour cette épreuve. Vérifiez chaque réponse avec les textes des pages de l’examen, comptez vos points dans chaque exercice et notez-les ci-dessous. Votre professeur NOFI peut les vérifier avec vous.',
    'Answer key': 'Corrigé',
    'Transcript of the recordings': 'Transcription des enregistrements',
    'Transcripts of the activities': 'Transcriptions des activités',
    'The examiner’s marking grid': 'La grille de l’examinateur',
    'The book’s vocabulary list (lexique)': 'Le lexique du livre',
    'The book’s answer key': 'Le corrigé du livre',
    // ---- Book exams: tout public (A1 to B2) and DELF B2 junior/scolaire ----
    'The four mock exams of the DELF B1 tout public book, marked with its answer key.': 'Les quatre examens blancs du livre DELF B1 tout public, corrigés avec son corrigé.',
    'Mock exam 1 from the DELF B1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 1 du livre DELF B1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 2 from the DELF B1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 2 du livre DELF B1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 3 from the DELF B1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 3 du livre DELF B1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 4 from the DELF B1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 4 du livre DELF B1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'The four mock exams of the DELF B2 tout public book, marked with its answer key.': 'Les quatre examens blancs du livre DELF B2 tout public, corrigés avec son corrigé.',
    'Mock exam 1 from the DELF B2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 1 du livre DELF B2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 2 from the DELF B2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 2 du livre DELF B2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 3 from the DELF B2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 3 du livre DELF B2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 4 from the DELF B2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 4 du livre DELF B2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 1 from the DELF A1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 1 du livre DELF A1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 2 from the DELF A1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 2 du livre DELF A1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 3 from the DELF A1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 3 du livre DELF A1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 4 from the DELF A1 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 4 du livre DELF A1 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'The four mock exams of the DELF A1 tout public book, marked with its answer key.': 'Les quatre examens blancs du livre DELF A1 tout public, corrigés avec son corrigé.',
    'Mock exam 1 from the DELF A2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 1 du livre DELF A2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 2 from the DELF A2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 2 du livre DELF A2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 3 from the DELF A2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 3 du livre DELF A2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'Mock exam 4 from the DELF A2 tout public book, with the original recordings. Listening and reading are marked with the book’s answer key.': 'Examen blanc 4 du livre DELF A2 tout public, avec les enregistrements originaux. La compréhension de l’oral et des écrits est corrigée avec le corrigé du livre.',
    'The four mock exams of the DELF A2 tout public book, marked with its answer key.': 'Les quatre examens blancs du livre DELF A2 tout public, corrigés avec son corrigé.',
    'Mock exam 1 from the DELF B2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 1 du livre DELF B2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 2 from the DELF B2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 2 du livre DELF B2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 3 from the DELF B2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 3 du livre DELF B2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 4 from the DELF B2 junior/scolaire book: the book’s pages and its original recordings. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 4 du livre DELF B2 junior/scolaire : les pages du livre et ses enregistrements originaux. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'The book’s four B2 mock exams with their original recordings.': 'Les quatre examens blancs B2 du livre, avec leurs enregistrements originaux.',
    'Role-play documents for your partner (the examiner’s prices and money)': 'Documents du jeu de rôle pour votre partenaire (les prix et l’argent de l’examinateur)',
    'Did what the task asks (type of text, reader, 250 words)': 'J’ai fait ce que demande la consigne (type de texte, destinataire, 250 mots)',
    'Argues clearly, with examples, and convinces the reader': 'J’argumente clairement, avec des exemples, et je convaincs le lecteur',
    'Well organised, with precise linking words': 'Texte bien organisé, avec des articulateurs précis',
    'Vocabulary: range, precision and accuracy': 'Vocabulaire : étendue, précision et correction',
    'Grammar: range and accuracy of complex structures': 'Grammaire : variété et correction des structures complexes',
    'Monologue: identified the issue and defended a clear opinion': 'Monologue : j’ai dégagé le problème et défendu une opinion claire',
    'Debate: defended my point of view and reacted to the examiner': 'Débat : j’ai défendu mon point de vue et réagi à l’examinateur',
    'Organised speech with linking words': 'Discours organisé, avec des articulateurs',
    'The book’s marking guide': 'Le guide de correction du livre',
    'DELF A1 — web mock exams': 'DELF A1 — examens blancs web',
    'The book’s four mock exams with their original recordings, plus all its practice activities.': 'Les quatre examens blancs du livre avec leurs enregistrements originaux, et toutes ses activités.',
    'Two more DELF A1 mock exams from the book’s web pack, marked with the book’s answer key.': 'Deux autres examens blancs DELF A1, tirés des compléments web du livre et corrigés avec le corrigé du livre.',
    'The practice activities of the DELF A1 junior/scolaire book, skill by skill. No timer and no score: read the page, play the track as often as you like, then check yourself with the transcript.': 'Les activités du livre DELF A1 junior/scolaire, compétence par compétence. Pas de chronomètre ni de note : lisez la page, écoutez la piste autant de fois que vous voulez, puis vérifiez avec la transcription.',
    'Mock exam 1 from the DELF A1 junior/scolaire book: the book’s pages and its original recording. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 1 du livre DELF A1 junior/scolaire : les pages du livre et son enregistrement original. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 2 from the DELF A1 junior/scolaire book: the book’s pages and its original recording. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 2 du livre DELF A1 junior/scolaire : les pages du livre et son enregistrement original. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 3 from the DELF A1 junior/scolaire book: the book’s pages and its original recording. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 3 du livre DELF A1 junior/scolaire : les pages du livre et son enregistrement original. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Mock exam 4 from the DELF A1 junior/scolaire book: the book’s pages and its original recording. The book has no answer key, so after each paper you check your answers with the transcript and enter your points.': 'Examen blanc 4 du livre DELF A1 junior/scolaire : les pages du livre et son enregistrement original. Le livre n’a pas de corrigé : après chaque épreuve, vous vérifiez vos réponses avec la transcription et vous notez vos points.',
    'Web mock exam 1 of the DELF A1 book, with the original recordings. Listening and reading are marked with the book’s answer key; writing and speaking use its marking guide.': 'Examen blanc web 1 du livre DELF A1, avec les enregistrements originaux. L’écoute et la lecture sont corrigées avec le corrigé du livre ; l’écrit et l’oral avec son guide de correction.',
    'Web mock exam 2 of the DELF A1 book, with the original recordings. Listening and reading are marked with the book’s answer key; writing and speaking use its marking guide.': 'Examen blanc web 2 du livre DELF A1, avec les enregistrements originaux. L’écoute et la lecture sont corrigées avec le corrigé du livre ; l’écrit et l’oral avec son guide de correction.'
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
