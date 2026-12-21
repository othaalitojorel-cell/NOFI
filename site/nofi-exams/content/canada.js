/* NOFI Practice Exams — TCF Canada and TEF Canada practice tests (original NOFI practice material).
 * Questions go from easy (A1) to hard (C1), as in the real tests. Listening and reading are
 * shortened practice sets; their timers keep the official pace per question. */
(function () {
  'use strict';
  var E = window.NOFI_EXAMS, Q = E.Q, R = E.rubrics;

  // ======================= TCF Canada =======================
  E.tracks.push({
    id: 'tcf-canada', group: 'official', name: 'TCF Canada', level: 'A1–C2',
    blurb: 'For Canadian immigration and citizenship. Questions get harder as you go; aim for CLB 7 (B2) in every skill.',
    tests: [{
      id: 'tcf-canada-1', title: 'TCF Canada — Practice test 1', kind: 'mock', scoring: 'percent',
      intro: 'A TCF Canada practice test. Writing and speaking follow the real format and timing. Listening and reading are 10-question practice sets, timed at the official pace (the real papers have 39 questions each).',
      sections: [
        {
          skill: 'listening', minutes: 10, points: 25, rate: 1,
          note: 'Official paper: 39 questions in 35 minutes. This practice set: 10 questions in 10 minutes.',
          instructions: 'Pour chaque document, lisez la question, puis écoutez. Dans le vrai test, vous n’entendez chaque document qu’une seule fois : ici aussi.\n\nChoisissez la bonne réponse.',
          parts: [
            {
              title: 'Document 1', plays: 1,
              script: [{ s: 'N', t: 'Mesdames et messieurs, le vol AC 8321 à destination de Thunder Bay partira de la porte vingt-deux au lieu de la porte quinze. L’embarquement commence dans dix minutes.' }],
              questions: [Q('Qu’est-ce qui change pour ce vol ?', ['L’heure de départ', 'La porte d’embarquement', 'La destination', 'Le numéro du vol'], 1)]
            },
            {
              title: 'Document 2', plays: 1,
              script: [{ s: 'N', t: 'Bonjour, ici la clinique dentaire du Lac. Nous devons déplacer votre rendez-vous de jeudi. Le docteur Gagnon est malade. Pouvez-vous nous rappeler pour choisir une autre date ? Merci.' }],
              questions: [Q('Pourquoi la clinique appelle-t-elle ?', ['Pour confirmer un rendez-vous', 'Pour changer un rendez-vous', 'Pour demander un paiement', 'Pour annoncer un nouveau dentiste'], 1)]
            },
            {
              title: 'Document 3', plays: 1,
              script: [
                { s: 'Homme', t: 'Bonjour, j’appelle pour l’appartement de la rue Cedar. Il est toujours disponible ?' },
                { s: 'Femme', t: 'Oui, à partir du premier juin. C’est un trois et demie, mille deux cents dollars par mois, chauffage compris.' },
                { s: 'Homme', t: 'Et l’électricité ?' },
                { s: 'Femme', t: 'Non, l’électricité est en plus. Et les animaux ne sont pas acceptés, désolée.' },
                { s: 'Homme', t: 'Ah… J’ai un petit chat. Bon, je vais réfléchir.' }
              ],
              questions: [
                Q('Qu’est-ce qui est compris dans le loyer ?', ['L’électricité', 'Le chauffage', 'Internet', 'Le stationnement'], 1),
                Q('Pourquoi l’homme hésite-t-il ?', ['Le loyer est trop cher.', 'L’appartement est trop petit.', 'Il a un animal.', 'La date ne lui convient pas.'], 2)
              ]
            },
            {
              title: 'Document 4', plays: 1,
              script: [
                { s: 'Journaliste', t: 'Depuis la pandémie, beaucoup d’employés travaillent de la maison. Madame Roy, vous êtes gestionnaire. Est-ce une bonne chose ?' },
                { s: 'Mme Roy', t: 'Dans l’ensemble, oui. Mes employés perdent moins de temps dans les transports et ils sont plus concentrés. Mais je remarque qu’ils ont plus de mal à séparer vie professionnelle et vie privée. Beaucoup répondent à leurs courriels à vingt-deux heures. Alors chez nous, on a décidé que personne n’envoie de messages après dix-huit heures.' }
              ],
              questions: [
                Q('Selon Mme Roy, quel est l’avantage principal du télétravail ?', ['Les salaires sont plus élevés.', 'Les employés gagnent du temps et se concentrent mieux.', 'Les bureaux coûtent moins cher.', 'Les réunions sont plus courtes.'], 1),
                Q('Quelle règle son entreprise a-t-elle adoptée ?', ['Le télétravail est limité à deux jours.', 'Les courriels sont interdits le soir.', 'Les employés doivent venir au bureau le lundi.', 'Les réunions commencent à 18 h.'], 1)
              ]
            },
            {
              title: 'Document 5', plays: 1,
              script: [{ s: 'N', t: 'On entend souvent que les jeunes ne s’engagent plus. Les chiffres disent pourtant le contraire : le bénévolat chez les dix-huit à vingt-quatre ans a augmenté ces cinq dernières années. Ce qui a changé, c’est la forme de l’engagement. Les jeunes s’investissent moins dans des associations sur le long terme, et davantage dans des projets ponctuels, souvent organisés sur les réseaux sociaux : une collecte de vêtements, un nettoyage de rivière. Pour les organismes traditionnels, le défi est donc de proposer des missions plus courtes et plus souples.' }],
              questions: [
                Q('Quelle idée reçue le chroniqueur conteste-t-il ?', ['Les jeunes utilisent trop les réseaux sociaux.', 'Les jeunes ne font plus de bénévolat.', 'Les associations manquent d’argent.', 'Le bénévolat est réservé aux retraités.'], 1),
                Q('Que devraient faire les organismes traditionnels ?', ['Recruter uniquement sur Internet', 'Offrir des missions plus courtes et flexibles', 'Payer les jeunes bénévoles', 'Organiser moins d’événements'], 1)
              ]
            },
            {
              title: 'Document 6', plays: 1,
              script: [{ s: 'N', t: 'La forêt boréale est souvent présentée comme un immense réservoir de carbone. C’est vrai, mais cette image est incomplète. Avec le réchauffement, les feux deviennent plus fréquents et plus intenses, et certaines zones, qui absorbaient du carbone, en rejettent désormais davantage qu’elles n’en stockent. Il serait donc imprudent de compter sur la forêt pour compenser nos émissions : la protéger est indispensable, mais cela ne dispense en rien de réduire ces émissions à la source.' }],
              questions: [
                Q('Quelle nuance la conférencière apporte-t-elle ?', ['La forêt boréale ne stocke pas de carbone.', 'Certaines zones de la forêt rejettent désormais plus de carbone qu’elles n’en absorbent.', 'Les feux de forêt sont moins fréquents qu’avant.', 'La forêt boréale grandit grâce au réchauffement.'], 1),
                Q('Quelle est sa conclusion ?', ['Il faut planter plus d’arbres pour compenser nos émissions.', 'Protéger la forêt suffit à régler le problème.', 'Protéger la forêt est nécessaire, mais il faut aussi réduire nos émissions.', 'Il faut arrêter de lutter contre les feux.'], 2)
              ]
            }
          ]
        },
        {
          skill: 'reading', minutes: 15, points: 25,
          note: 'Official paper: 39 questions in 60 minutes. This practice set: 10 questions in 15 minutes.',
          instructions: 'Lisez chaque document et choisissez la bonne réponse. Les questions deviennent plus difficiles.',
          parts: [
            {
              title: 'Document 1', doc: 'Panneau',
              text: 'PISCINE FERMÉE POUR ENTRETIEN DU 3 AU 10 MARS. MERCI DE VOTRE COMPRÉHENSION.',
              questions: [Q('Que signifie ce panneau ?', ['La piscine est ouverte en mars.', 'On ne peut pas nager pendant une semaine.', 'La piscine cherche du personnel.', 'Les cours de natation sont annulés en été.'], 1)]
            },
            {
              title: 'Document 2', doc: 'Texto',
              text: 'Salut ! Je suis en retard, le bus est en panne. Commande pour moi, j’arrive dans 20 minutes. Désolée ! — Karine',
              questions: [Q('Que demande Karine ?', ['D’annuler le repas', 'De venir la chercher', 'De commander à sa place', 'D’attendre le prochain bus'], 2)]
            },
            {
              title: 'Document 3', doc: 'Offre d’emploi',
              heading: 'Préposé(e) à l’accueil — Centre de santé communautaire',
              text: 'Poste permanent, 30 heures par semaine, du mardi au samedi. Tâches : accueillir les patients, prendre les rendez-vous, répondre au téléphone. Exigences : bilinguisme français-anglais, expérience en service à la clientèle (un an minimum), connaissance d’Excel. Salaire : 22 $ de l’heure. Envoyez votre CV et une lettre de motivation avant le 15 avril.',
              questions: [
                Q('Quelle condition est obligatoire pour ce poste ?', ['Avoir un diplôme en soins infirmiers', 'Parler français et anglais', 'Travailler le dimanche', 'Avoir une voiture'], 1),
                Q('Que faut-il envoyer ?', ['Un CV seulement', 'Un CV et une lettre de motivation', 'Des références et un diplôme', 'Un formulaire en ligne'], 1)
              ]
            },
            {
              title: 'Document 4', doc: 'Article',
              heading: 'Un autobus entre les villes du Nord',
              text: 'Depuis la fin du service d’autocar privé, il y a plusieurs années, il était très difficile de voyager entre les villes du Nord de l’Ontario sans voiture. Le nouveau service provincial relie désormais Sudbury, Timmins et Hearst plusieurs fois par semaine. Pour les personnes âgées et les étudiants, c’est un soulagement : ils peuvent se rendre à leurs rendez-vous médicaux ou rentrer dans leur famille. Certains élus trouvent cependant la fréquence encore insuffisante et demandent des départs quotidiens.',
              questions: [
                Q('Quel problème le nouveau service veut-il résoudre ?', ['Le prix trop élevé de l’essence', 'Le manque de transport entre les villes', 'Les embouteillages à Sudbury', 'Le manque de médecins'], 1),
                Q('Que reprochent certains élus ?', ['Les billets sont trop chers.', 'Il n’y a pas assez de départs.', 'Les bus ne vont pas à Sudbury.', 'Le service est réservé aux étudiants.'], 1)
              ]
            },
            {
              title: 'Document 5', doc: 'Lettre ouverte',
              text: 'Madame la mairesse,\n\nLa fermeture prévue de la bibliothèque de quartier est présentée comme une simple mesure d’économie. Elle aura pourtant un coût bien réel : pour de nombreux nouveaux arrivants, c’est le seul endroit où l’on peut accéder gratuitement à Internet, suivre un atelier de conversation ou faire imprimer un CV. Plutôt que de la fermer, pourquoi ne pas réduire ses heures d’ouverture et la partager avec les organismes communautaires du secteur ? Les économies seraient moindres, certes, mais le service serait préservé.',
              questions: [
                Q('Quel est le but de cette lettre ?', ['Remercier la mairesse', 'S’opposer à la fermeture de la bibliothèque', 'Demander un nouvel emploi', 'Annoncer un atelier de conversation'], 1),
                Q('Que propose l’auteur ?', ['Augmenter le budget de la bibliothèque', 'Fermer d’autres services municipaux', 'Réduire les heures et partager les locaux', 'Rendre l’accès à Internet payant'], 2)
              ]
            },
            {
              title: 'Document 6', doc: 'Essai (extrait)',
              text: 'On aurait tort de voir dans le bilinguisme une simple addition de deux langues. Le locuteur bilingue ne dispose pas de deux systèmes étanches qu’il activerait tour à tour : ses langues s’influencent, se répondent, et c’est précisément de ce va-et-vient que naît une certaine souplesse de pensée. Encore faut-il que les deux langues bénéficient d’un statut comparable ; lorsque l’une est perçue comme celle de la réussite et l’autre comme celle du foyer, le bilinguisme tend à n’être qu’une étape vers l’unilinguisme.',
              questions: [
                Q('Selon l’auteur, le bilinguisme…', ['consiste à utiliser deux langues complètement séparées', 'crée une interaction entre les langues qui assouplit la pensée', 'est une difficulté pour apprendre', 'n’existe pas vraiment'], 1),
                Q('Dans quelle situation le bilinguisme risque-t-il de disparaître ?', ['Quand on parle les deux langues à la maison', 'Quand les deux langues ont le même prestige', 'Quand une langue est jugée plus utile socialement que l’autre', 'Quand on apprend une langue trop tard'], 2)
              ]
            }
          ]
        },
        {
          skill: 'writing', minutes: 60, points: 25, rubric: R.writingCanada,
          instructions: 'Trois tâches, à faire en 60 minutes. Respectez le nombre de mots demandé.',
          tasks: [
            {
              title: 'Tâche 1 — Message (60 à 120 mots)',
              minWords: 60,
              prompt: 'Vous venez d’emménager dans un nouvel immeuble. Vous écrivez un message à vos voisins pour vous présenter et les inviter à prendre un café chez vous samedi après-midi. Donnez les informations utiles.',
              model: 'Bonjour à tous,\n\nJe m’appelle Andrés et je viens d’emménager dans l’appartement 304 avec ma femme et notre fils de cinq ans. Nous arrivons de Bogotá et nous sommes très contents de découvrir Sudbury !\n\nPour faire connaissance, nous vous invitons à prendre un café samedi prochain, de 14 h à 16 h, chez nous. Il y aura aussi des gâteaux colombiens. Les enfants sont les bienvenus.\n\nSi vous ne pouvez pas venir, n’hésitez pas à frapper à notre porte quand vous voulez.\n\nAu plaisir de vous rencontrer,\nAndrés'
            },
            {
              title: 'Tâche 2 — Article (120 à 150 mots)',
              minWords: 120,
              prompt: 'Le journal de votre ville cherche des témoignages : « Une activité qui vous a aidé à vous intégrer au Canada. » Écrivez un article pour raconter cette expérience et expliquer ce qu’elle vous a apporté.',
              model: 'Quand je suis arrivée à Timmins il y a trois ans, je ne connaissais personne. L’hiver était long et je me sentais seule. Une collègue m’a alors parlé d’un club de raquette qui se réunissait chaque dimanche.\n\nAu début, j’hésitais : je n’avais jamais marché dans la neige profonde ! Pourtant, dès la première sortie, j’ai été accueillie chaleureusement. Les membres m’ont prêté du matériel et m’ont expliqué comment m’habiller contre le froid.\n\nCette activité m’a apporté bien plus qu’une forme physique. J’ai amélioré mon français, j’ai découvert les sentiers de la région et, surtout, je me suis fait de vrais amis. Aujourd’hui, c’est moi qui accueille les nouveaux. Je conseille à tous les nouveaux arrivants de ne pas rester chez eux l’hiver : c’est la meilleure saison pour créer des liens.'
            },
            {
              title: 'Tâche 3 — Comparer deux points de vue (120 à 180 mots)',
              minWords: 120,
              prompt: 'Sujet : Faut-il interdire les téléphones cellulaires à l’école ?\n\nDocument 1 : « Le téléphone en classe distrait les élèves et favorise l’intimidation en ligne. Depuis l’interdiction, nos élèves se parlent davantage pendant les pauses. » — Une directrice d’école\n\nDocument 2 : « Interdire le téléphone, c’est refuser d’apprendre aux jeunes à l’utiliser de façon responsable. C’est aussi un outil utile pour rechercher de l’information. » — Un enseignant\n\nPrésentez brièvement les deux opinions, puis donnez votre point de vue en le justifiant.',
              model: 'La place du téléphone cellulaire à l’école fait débat. Pour une directrice d’école, il faut l’interdire, car il distrait les élèves et facilite l’intimidation en ligne ; elle observe d’ailleurs que, depuis l’interdiction, les élèves communiquent davantage entre eux. À l’inverse, un enseignant estime que l’interdiction empêche d’apprendre aux jeunes un usage responsable et prive la classe d’un outil de recherche utile.\n\nÀ mon avis, une interdiction totale n’est pas la meilleure solution. Il est vrai que les notifications nuisent à la concentration, mais les élèves utiliseront ces appareils toute leur vie. L’école est justement le lieu où l’on peut leur apprendre à vérifier une information ou à protéger leur vie privée. Je propose donc une règle intermédiaire : le téléphone reste éteint dans le sac, sauf quand l’enseignant demande de l’utiliser pour une activité précise. Ainsi, on limite les distractions tout en développant l’esprit critique des élèves.'
            }
          ]
        },
        {
          skill: 'speaking', minutes: 12, points: 25, rubric: R.speakingCanada,
          instructions: 'Trois tâches. La tâche 2 a 2 minutes de préparation. Enregistrez chaque tâche.',
          prep: 'Tâche 1 : sans préparation. Tâche 2 : 2 minutes de préparation incluses. Tâche 3 : sans préparation.',
          tasks: [
            {
              title: 'Tâche 1 — Entretien dirigé (2 minutes)',
              seconds: 120,
              prompt: 'Présentez-vous : votre parcours, votre travail ou vos études, pourquoi vous voulez vivre au Canada, vos projets.',
              hints: ['Je suis originaire de…', 'J’ai travaillé comme…', 'J’ai choisi le Canada parce que…', 'Dans cinq ans, j’aimerais…'],
              model: 'Je m’appelle Fatou, je suis originaire de Dakar, au Sénégal. J’ai étudié la comptabilité et j’ai travaillé six ans dans un cabinet. J’ai choisi le Canada parce que mon frère vit à Ottawa et parce que je veux travailler dans un pays bilingue. Je suis arrivée il y a huit mois et je suis des cours pour faire reconnaître mon diplôme. Dans cinq ans, j’aimerais ouvrir mon propre cabinet pour aider les petites entreprises francophones.'
            },
            {
              title: 'Tâche 2 — Exercice en interaction (5 min 30)',
              seconds: 330,
              prompt: 'Vous voulez vous inscrire à un cours de cuisine dans un centre communautaire. Vous téléphonez pour obtenir des informations : horaires, prix, niveau, matériel, nombre de participants, possibilités de paiement. Posez au moins six questions. (L’examinateur joue l’employé : imaginez ses réponses ou demandez à un ami de jouer ce rôle.)',
              hints: ['Je vous appelle au sujet de…', 'Pourriez-vous me dire… ?', 'Est-ce qu’il faut… ?', 'Et si je dois annuler… ?'],
              model: 'Bonjour, je vous appelle au sujet du cours de cuisine annoncé sur votre site. Pourriez-vous me dire quels jours il a lieu ? … Et combien de temps dure chaque séance ? … Quel est le prix de la session complète ? … Est-ce qu’on peut payer en deux fois ? … Le cours convient-il aux débutants ? … Est-ce qu’il faut apporter nos ustensiles ou nos ingrédients ? … Combien de participants y a-t-il par groupe ? … Et si je dois manquer un cours, est-ce que je peux le rattraper ? … Merci beaucoup, je vais m’inscrire en ligne ce soir.'
            },
            {
              title: 'Tâche 3 — Expression d’un point de vue (4 min 30)',
              seconds: 270,
              prompt: 'Sujet : « Vivre dans une petite ville est plus agréable que vivre dans une grande ville. » Êtes-vous d’accord ? Donnez votre opinion avec des arguments et des exemples.',
              hints: ['À mon avis…', 'D’un côté… de l’autre…', 'Par exemple…', 'Cependant…', 'En conclusion…'],
              model: 'À mon avis, cela dépend de la période de la vie, mais je suis plutôt d’accord. D’un côté, une petite ville offre une meilleure qualité de vie : le logement coûte moins cher, on perd moins de temps dans les transports et la nature est proche. Par exemple, à North Bay, je peux aller au travail à pied et faire du canot le soir. De plus, les gens se connaissent et s’entraident. Cependant, les grandes villes offrent plus d’emplois spécialisés, plus d’activités culturelles et de meilleurs services de santé. Pour un jeune diplômé, Toronto ou Montréal peut être un bon choix. En conclusion, pour une famille comme la mienne, la petite ville est plus agréable, à condition d’avoir un emploi stable.'
            }
          ]
        }
      ]
    }]
  });

  // ======================= TEF Canada =======================
  E.tracks.push({
    id: 'tef-canada', group: 'official', name: 'TEF Canada', level: 'A1–C2',
    blurb: 'Accepted for Express Entry and citizenship. Oral simulations and a two-part writing paper; aim for CLB 7+.',
    tests: [{
      id: 'tef-canada-1', title: 'TEF Canada — Practice test 1', kind: 'mock', scoring: 'percent',
      intro: 'A TEF Canada practice test. Writing and speaking follow the real format and timing. Listening and reading are 10-question practice sets, timed at the official pace (the real papers have 40 questions each).',
      sections: [
        {
          skill: 'listening', minutes: 10, points: 25, rate: 1,
          note: 'Official paper: 40 questions in 40 minutes. This practice set: 10 questions in 10 minutes.',
          instructions: 'Écoutez chaque document une seule fois, puis choisissez la bonne réponse. Lisez la question avant d’écouter.',
          parts: [
            {
              title: 'Document 1', plays: 1,
              script: [{ s: 'N', t: 'Attention, attention : en raison de la tempête de neige, toutes les écoles du conseil scolaire sont fermées aujourd’hui. Les autobus scolaires ne circulent pas.' }],
              questions: [Q('Pourquoi les écoles sont-elles fermées ?', ['À cause d’une grève', 'À cause du mauvais temps', 'Pour un jour férié', 'Pour des travaux'], 1)]
            },
            {
              title: 'Document 2', plays: 1,
              script: [
                { s: 'Femme', t: 'Pardon monsieur, le bureau de Service Canada, c’est bien dans ce bâtiment ?' },
                { s: 'Homme', t: 'Non, c’est en face, à côté de la banque. Mais attention, ils ferment à seize heures.' }
              ],
              questions: [Q('Où se trouve le bureau de Service Canada ?', ['Dans le même bâtiment', 'En face, à côté de la banque', 'Derrière la banque', 'Au deuxième étage'], 1)]
            },
            {
              title: 'Document 3', plays: 1,
              script: [
                { s: 'Employé', t: 'Ressources humaines, bonjour.' },
                { s: 'Femme', t: 'Bonjour, c’est Amina Saïdi. J’ai passé une entrevue mardi pour le poste de technicienne. Je voulais savoir si vous aviez pris une décision.' },
                { s: 'Employé', t: 'Pas encore, madame. Nous rencontrons deux autres candidats cette semaine. Nous rappellerons tout le monde lundi prochain.' },
                { s: 'Femme', t: 'Très bien. Est-ce que je peux vous envoyer une lettre de référence de mon ancien employeur ?' },
                { s: 'Employé', t: 'Bien sûr, envoyez-la par courriel.' }
              ],
              questions: [
                Q('Pourquoi Amina téléphone-t-elle ?', ['Pour annuler son entrevue', 'Pour connaître le résultat de son entrevue', 'Pour demander un salaire plus élevé', 'Pour poser sa candidature'], 1),
                Q('Que va-t-elle envoyer ?', ['Son diplôme', 'Une nouvelle candidature', 'Une lettre de référence', 'Son horaire de disponibilités'], 2)
              ]
            },
            {
              title: 'Document 4', plays: 1,
              script: [{ s: 'N', t: 'Bonne nouvelle pour les cyclistes de Sudbury : la ville va construire vingt kilomètres de nouvelles pistes cyclables d’ici deux ans. Le projet coûtera huit millions de dollars, financés en partie par le gouvernement fédéral. Les commerçants du centre-ville sont toutefois inquiets : ils craignent de perdre des places de stationnement, et donc des clients. La ville promet de les consulter avant de commencer les travaux.' }],
              questions: [
                Q('De quoi parle ce reportage ?', ['D’une course de vélo', 'D’un projet de pistes cyclables', 'De la fermeture du centre-ville', 'D’un nouveau stationnement'], 1),
                Q('Pourquoi les commerçants sont-ils inquiets ?', ['Les travaux vont durer dix ans.', 'Ils devront payer une partie du projet.', 'Ils pourraient perdre des places de stationnement.', 'Les cyclistes ne font pas d’achats.'], 2)
              ]
            },
            {
              title: 'Document 5', plays: 1,
              script: [
                { s: 'Animatrice', t: 'Docteur Lefebvre, on parle beaucoup de la semaine de quatre jours. Qu’en pensez-vous ?' },
                { s: 'Dr Lefebvre', t: 'Les premières expériences sont encourageantes : moins d’épuisement, moins d’absences. Mais attention à une fausse bonne idée : si l’on garde la même charge de travail en la concentrant sur quatre jours plus longs, on risque d’obtenir l’effet inverse. Le vrai changement, c’est de revoir l’organisation du travail : moins de réunions inutiles, des priorités plus claires.' }
              ],
              questions: [
                Q('Quel risque le médecin signale-t-il ?', ['Une baisse des salaires', 'Des journées plus longues et plus fatigantes', 'Une hausse du chômage', 'Une perte de clients'], 1),
                Q('Selon lui, quelle est la condition du succès ?', ['Travailler plus vite', 'Réorganiser le travail', 'Augmenter le nombre de réunions', 'Embaucher plus d’employés'], 1)
              ]
            },
            {
              title: 'Document 6', plays: 1,
              script: [{ s: 'N', t: 'Contrairement à une idée tenace, la traduction automatique n’a pas rendu l’apprentissage des langues superflu. Elle a plutôt déplacé ce que l’on attend de l’apprenant. Comprendre le sens littéral d’un texte devient facile ; saisir l’ironie, le sous-entendu, le registre — bref, tout ce qui relève de la relation entre les personnes — reste hors de portée de la machine. Paradoxalement, plus l’outil progresse, plus la valeur de ces compétences fines augmente sur le marché du travail.' }],
              questions: [
                Q('Selon le document, la traduction automatique…', ['remplace l’apprentissage des langues', 'change les compétences importantes pour l’apprenant', 'comprend parfaitement l’ironie', 'est inutile au travail'], 1),
                Q('Quelles compétences deviennent plus précieuses ?', ['La compréhension du sens littéral', 'La vitesse de lecture', 'La compréhension des nuances et des relations humaines', 'La connaissance du vocabulaire technique'], 2)
              ]
            }
          ]
        },
        {
          skill: 'reading', minutes: 15, points: 25,
          note: 'Official paper: 40 questions in 60 minutes. This practice set: 10 questions in 15 minutes.',
          instructions: 'Lisez chaque document et choisissez la bonne réponse.',
          parts: [
            {
              title: 'Document 1', doc: 'Étiquette',
              text: 'Sirop contre la toux — Adultes : 10 ml trois fois par jour. Ne pas donner aux enfants de moins de 6 ans. Conserver au réfrigérateur après ouverture.',
              questions: [Q('Selon l’étiquette, que faut-il faire après avoir ouvert la bouteille ?', ['La garder au froid', 'La jeter après une semaine', 'La secouer', 'La garder au soleil'], 0)]
            },
            {
              title: 'Document 2', doc: 'Courriel',
              text: 'Bonjour Monsieur Petit,\n\nVotre commande n° 4521 (une table et quatre chaises) sera livrée le mercredi 6 novembre entre 13 h et 17 h. Une personne doit être présente pour signer. Si cette date ne vous convient pas, répondez à ce courriel avant lundi.\n\nService à la clientèle — Meubles Laurentides',
              questions: [
                Q('Que doit faire M. Petit le jour de la livraison ?', ['Payer la livraison', 'Être présent pour signer', 'Monter les meubles', 'Appeler le livreur'], 1),
                Q('S’il veut changer la date, il doit…', ['téléphoner au magasin', 'aller au magasin', 'répondre au courriel avant lundi', 'commander de nouveau'], 2)
              ]
            },
            {
              title: 'Document 3', doc: 'Annonce',
              heading: 'Cours de français gratuits pour nouveaux arrivants',
              text: 'Vous êtes résident permanent ou réfugié ? Le programme CLIC offre des cours de français gratuits, en classe ou en ligne, de jour ou de soir. Une garderie est disponible pendant les cours de jour. Avant de commencer, vous devez passer une évaluation de votre niveau. Prenez rendez-vous au centre d’évaluation le plus proche.',
              questions: [
                Q('Qui peut suivre ces cours gratuitement ?', ['Tous les étudiants', 'Les résidents permanents et les réfugiés', 'Les touristes', 'Les employés du gouvernement'], 1),
                Q('Que faut-il faire avant de commencer ?', ['Payer des frais d’inscription', 'Passer une évaluation de niveau', 'Trouver une garderie', 'Acheter un manuel'], 1)
              ]
            },
            {
              title: 'Document 4', doc: 'Article',
              heading: 'Le retour des jardins collectifs',
              text: 'À Thunder Bay comme ailleurs, les jardins collectifs connaissent un succès croissant. La hausse du prix des légumes explique en partie cet engouement, mais elle n’est pas la seule raison. Pour beaucoup de participants, le jardin est d’abord un lieu de rencontre : on y échange des conseils, des recettes et, parfois, des mots dans une nouvelle langue. Les listes d’attente s’allongent, et la ville envisage d’ouvrir trois nouveaux terrains l’an prochain.',
              questions: [
                Q('Selon l’article, pourquoi les gens participent-ils aux jardins collectifs ?', ['Seulement pour économiser', 'Pour économiser, mais aussi pour créer des liens', 'Parce que c’est obligatoire', 'Pour vendre leurs légumes'], 1),
                Q('Que prévoit la ville ?', ['Fermer certains jardins', 'Augmenter le prix des terrains', 'Ouvrir de nouveaux terrains', 'Supprimer les listes d’attente'], 2)
              ]
            },
            {
              title: 'Document 5', doc: 'Chronique',
              text: 'Il est de bon ton de déplorer que l’on ne lise plus. Les statistiques de vente de livres semblent donner raison aux pessimistes. Pourtant, jamais nous n’avons autant lu : messages, articles, fils d’actualité. Ce qui recule, ce n’est pas la lecture, mais la lecture longue, celle qui exige une attention soutenue pendant des heures. Or c’est elle qui permet de suivre un raisonnement complexe jusqu’au bout. L’enjeu n’est donc pas de faire lire davantage, mais de préserver notre capacité à lire lentement.',
              questions: [
                Q('Quelle est la thèse de l’auteur ?', ['On lit moins qu’avant.', 'On lit beaucoup, mais on lit moins longtemps et moins profondément.', 'Les livres vont disparaître.', 'Les messages sont plus utiles que les livres.'], 1),
                Q('Pourquoi la lecture longue est-elle importante selon lui ?', ['Elle fait vendre plus de livres.', 'Elle permet de suivre un raisonnement complexe.', 'Elle est plus rapide.', 'Elle remplace l’école.'], 1)
              ]
            }
          ]
        },
        {
          skill: 'writing', minutes: 60, points: 25, rubric: R.writingCanada,
          instructions: 'Deux sections : la section A (25 minutes conseillées) et la section B (35 minutes conseillées).',
          tasks: [
            {
              title: 'Section A — Terminer un article (80 mots minimum)',
              minWords: 80,
              prompt: 'Lisez le début de cet article et écrivez la suite (au moins 80 mots). Racontez ce qui s’est passé, en plusieurs paragraphes.\n\n« Hier soir, les habitants du quartier Minnow Lake ont eu une belle surprise. Vers vingt heures, alors qu’une panne d’électricité plongeait toute la rue dans le noir, … »',
              model: '… une voisine, Mme Paquette, est sortie avec une grande lampe de camping et a frappé aux portes pour vérifier que tout le monde allait bien.\n\nPeu à peu, les habitants se sont réunis dans la rue. Un jeune couple a apporté un barbecue et a fait cuire les saucisses qui risquaient de se perdre dans les congélateurs. Les enfants ont joué au hockey sur la glace du stationnement, éclairés par les phares d’une voiture.\n\nL’électricité est revenue vers vingt-deux heures trente, mais personne n’avait envie de rentrer. « Je vis ici depuis dix ans et c’est la première fois que je parle à certains voisins », a confié un résident. Les habitants ont décidé d’organiser une fête de quartier chaque été.'
            },
            {
              title: 'Section B — Donner son opinion (200 mots minimum)',
              minWords: 200,
              prompt: 'Vous lisez cette affirmation sur le forum d’un journal : « Les entreprises devraient obliger tous leurs employés à revenir travailler au bureau cinq jours par semaine. »\n\nVous écrivez une lettre au journal pour donner votre opinion. Présentez au moins trois arguments précis, avec des exemples. (200 mots minimum)',
              model: 'Madame, Monsieur,\n\nJ’ai lu avec intérêt l’affirmation selon laquelle les employés devraient revenir au bureau cinq jours par semaine. Je ne partage pas du tout ce point de vue, pour plusieurs raisons.\n\nTout d’abord, le télétravail permet d’économiser beaucoup de temps. Dans le Nord de l’Ontario, certains employés font une heure de route l’hiver, sur des routes dangereuses. Ce temps pourrait être consacré au travail ou à la famille.\n\nEnsuite, de nombreuses études montrent que la productivité ne baisse pas à la maison, au contraire. Pour des tâches qui demandent de la concentration, comme la rédaction de rapports, un bureau à aire ouverte est souvent plus bruyant qu’un domicile.\n\nEnfin, imposer le bureau à temps plein ferait fuir les talents. Ma propre entreprise a perdu deux excellents employés après avoir supprimé le télétravail ; ils ont trouvé facilement un poste plus flexible.\n\nJe reconnais toutefois que le contact humain est important, surtout pour former les nouveaux employés. C’est pourquoi un modèle hybride, avec deux ou trois jours au bureau, me semble le meilleur compromis.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nOmar Haddad'
            }
          ]
        },
        {
          skill: 'speaking', minutes: 15, points: 25, rubric: R.speakingCanada,
          instructions: 'Deux sections. Section A : obtenir des informations (5 minutes). Section B : convaincre (10 minutes).',
          prep: 'Pas de préparation dans le vrai test : lisez le document et commencez.',
          tasks: [
            {
              title: 'Section A — Obtenir des informations (5 minutes)',
              seconds: 300,
              prompt: 'Vous lisez cette annonce :\n\n« Appartement à louer — 2 chambres, centre-ville de North Bay. Libre bientôt. Animaux ? À discuter. Appelez Julie. »\n\nVous téléphonez à Julie. Posez-lui une dizaine de questions pour obtenir toutes les informations dont vous avez besoin (prix, date, charges, transport, animaux, visite…).',
              hints: ['Bonjour, j’appelle au sujet de…', 'Est-ce que le chauffage est compris ?', 'À partir de quand… ?', 'Serait-il possible de… ?'],
              model: 'Bonjour, je m’appelle Liam, j’appelle au sujet de l’appartement à louer au centre-ville. Il est encore disponible ? … Quel est le loyer mensuel ? … Est-ce que le chauffage et l’électricité sont compris ? … À partir de quand est-il libre ? … Il est à quel étage ? Il y a un ascenseur ? … Est-ce qu’il y a un stationnement ? … L’arrêt d’autobus est-il proche ? … J’ai un petit chien très calme ; est-ce que ce serait possible ? … Faut-il signer un bail d’un an ? … Serait-il possible de le visiter samedi matin ? … Parfait, merci beaucoup.'
            },
            {
              title: 'Section B — Présenter et convaincre (10 minutes)',
              seconds: 600,
              prompt: 'Vous avez vu cette annonce :\n\n« Club de randonnée du Nord — Sorties tous les dimanches, en toute saison. Raquettes prêtées l’hiver. Inscription : 50 $ par an. »\n\nVous présentez cette activité à un ami qui préfère rester à la maison le week-end. Essayez de le convaincre de s’inscrire avec vous. Répondez à ses objections (le froid, le prix, le manque de temps…).',
              hints: ['Tu sais, j’ai vu…', 'Ça te ferait du bien de…', 'Je comprends, mais…', 'En plus…', 'Et si on essayait une seule fois ?'],
              model: 'Tu sais, j’ai vu une annonce pour un club de randonnée, et j’ai tout de suite pensé à toi. Ils font une sortie chaque dimanche, même en hiver. … Je comprends que tu n’aimes pas le froid, mais l’hiver ils prêtent les raquettes, et quand on marche, on a vite chaud. … Le prix ? 50 $ pour toute l’année, c’est moins d’un dollar par sortie ! Une seule séance de cinéma coûte plus cher. … Tu dis que tu manques de temps, mais une sortie dure trois heures le dimanche matin : tu auras tout l’après-midi pour te reposer. En plus, tu te plains souvent d’être stressé ; marcher en forêt, c’est idéal pour décompresser. Et on rencontrerait des gens, ce qui est utile quand on vient d’arriver. Écoute, et si on essayait une seule fois ? Si tu n’aimes pas, je ne t’en parle plus, promis.'
            }
          ]
        }
      ]
    }]
  });
})();
