/* NOFI Practice Exams — DELF A1 and DELF A2 mock exams (original NOFI practice material). */
(function () {
  'use strict';
  var E = window.NOFI_EXAMS, Q = E.Q, R = E.rubrics;

  // ======================= DELF A1 =======================
  E.tracks.push({
    id: 'delf-a1', group: 'official', name: 'DELF A1', level: 'A1',
    blurb: 'The first official French diploma. Four skills, each out of 25 — you pass with 50 out of 100.',
    tests: [{
      id: 'delf-a1-1', title: 'DELF A1 — Mock exam 1', kind: 'mock', scoring: 'delf',
      intro: 'A full DELF A1 mock exam: 1 h 20 min of written papers plus the oral. To pass you need 50 out of 100, with at least 5 out of 25 in every skill.',
      sections: [
        {
          skill: 'listening', minutes: 20, points: 25, rate: 0.85,
          instructions: 'Vous allez entendre quatre documents. Lisez d’abord les questions, puis écoutez. Vous pouvez écouter chaque document deux fois.\n\nRépondez en choisissant la bonne réponse.',
          parts: [
            {
              title: 'Exercice 1 — Un message sur le répondeur',
              instructions: 'Vous entendez ce message sur votre téléphone.',
              script: [
                { s: 'Claire', t: 'Bonjour Paul, c’est Claire. Samedi, c’est l’anniversaire de Julie. On fait une fête chez moi à dix-neuf heures. Tu peux apporter un dessert ? Un gâteau au chocolat, par exemple. Mon adresse, c’est douze, rue Lavoie. Appelle-moi au sept cent cinq, deux cent trente-quatre, cinquante-six, soixante-dix-huit. À samedi !' }
              ],
              questions: [
                Q('Pourquoi Claire téléphone-t-elle ?', ['Pour inviter Paul à une fête', 'Pour annuler un rendez-vous', 'Pour demander une adresse'], 0),
                Q('La fête commence à quelle heure ?', ['17 h', '19 h', '21 h'], 1),
                Q('Qu’est-ce que Paul doit apporter ?', ['Des boissons', 'Un cadeau', 'Un gâteau'], 2)
              ]
            },
            {
              title: 'Exercice 2 — Une annonce au supermarché',
              script: [
                { s: 'N', t: 'Chers clients, bonjour. Aujourd’hui, au rayon fruits, les pommes sont à deux dollars le kilo. Et au rayon boulangerie, deux baguettes pour le prix d’une ! Attention : le magasin ferme exceptionnellement à dix-huit heures ce soir. Merci et bonnes courses.' }
              ],
              questions: [
                Q('Combien coûtent les pommes ?', ['1 $ le kilo', '2 $ le kilo', '3 $ le kilo'], 1),
                Q('Ce soir, le magasin ferme à…', ['18 h', '20 h', '22 h'], 0)
              ]
            },
            {
              title: 'Exercice 3 — La météo à la radio',
              script: [
                { s: 'N', t: 'Voici la météo pour demain dans le Nord de l’Ontario. Le matin, il va neiger à Sudbury et à Timmins. L’après-midi, le soleil revient. Il va faire froid : moins quinze degrés. Mettez vos bonnes bottes et votre tuque !' }
              ],
              questions: [
                Q('Demain matin, quel temps va-t-il faire ?', ['Il va pleuvoir.', 'Il va neiger.', 'Il va faire soleil.'], 1),
                Q('Quelle température annonce-t-on ?', ['− 5 °C', '− 15 °C', '− 50 °C'], 1)
              ]
            },
            {
              title: 'Exercice 4 — Petits dialogues',
              instructions: 'Vous allez entendre trois petits dialogues. Où sont les personnes ?',
              script: [
                { s: 'N', t: 'Dialogue un.' },
                { s: 'Femme', t: 'Bonjour, un billet pour Toronto, s’il vous plaît.' },
                { s: 'Homme', t: 'Aller simple ou aller-retour ? Le train part à quatorze heures, quai numéro deux.' },
                { s: 'N', t: 'Dialogue deux.' },
                { s: 'Homme', t: 'Bonjour docteur, j’ai mal à la tête et j’ai de la fièvre.' },
                { s: 'Femme', t: 'Depuis quand ? Ouvrez la bouche, s’il vous plaît.' },
                { s: 'N', t: 'Dialogue trois.' },
                { s: 'Femme', t: 'Je voudrais une soupe et une salade, s’il vous plaît.' },
                { s: 'Homme', t: 'Très bien. Et comme boisson, madame ?' }
              ],
              questions: [
                Q('Dialogue 1 : où sont les personnes ?', ['À la gare', 'À la banque', 'À l’école'], 0),
                Q('Dialogue 2 : où sont les personnes ?', ['À la pharmacie', 'Chez le médecin', 'Au cinéma'], 1),
                Q('Dialogue 3 : où sont les personnes ?', ['Dans un magasin de vêtements', 'Au restaurant', 'À la poste'], 1)
              ]
            }
          ]
        },
        {
          skill: 'reading', minutes: 30, points: 25,
          instructions: 'Lisez les documents puis répondez aux questions en choisissant la bonne réponse.',
          parts: [
            {
              title: 'Exercice 1 — Un courriel',
              doc: 'Courriel',
              heading: 'De : Sofia — Objet : Ma nouvelle vie à Sudbury',
              text: 'Salut Marc,\n\nJe suis à Sudbury depuis deux semaines. J’habite dans un petit appartement près du lac Ramsey. Je travaille dans une pharmacie, du lundi au vendredi. Le week-end, je fais du ski avec mes nouveaux collègues. Il fait très froid, mais j’adore la neige !\n\nTu viens me voir en février ? Il y a une chambre pour toi.\n\nBisous,\nSofia',
              questions: [
                Q('Où habite Sofia ?', ['Dans une maison en ville', 'Dans un appartement près d’un lac', 'Chez ses collègues'], 1),
                Q('Quel est le travail de Sofia ?', ['Elle travaille dans une pharmacie.', 'Elle est professeure de ski.', 'Elle travaille dans un hôtel.'], 0),
                Q('Que propose Sofia à Marc ?', ['De faire du ski samedi', 'De venir chez elle en février', 'De chercher un appartement'], 1)
              ]
            },
            {
              title: 'Exercice 2 — Une affiche',
              doc: 'Affiche',
              heading: 'Bibliothèque municipale — Horaires d’hiver',
              text: 'Lundi : fermé\nMardi à vendredi : 10 h – 20 h\nSamedi : 9 h – 17 h\nDimanche : 13 h – 17 h\n\nHeure du conte pour les enfants (3 à 6 ans) : le samedi à 10 h 30. Gratuit !\nLa carte de bibliothèque est gratuite pour les résidents. Apportez une pièce d’identité.',
              questions: [
                Q('Quel jour la bibliothèque est-elle fermée ?', ['Le lundi', 'Le samedi', 'Le dimanche'], 0),
                Q('L’heure du conte est pour…', ['les adolescents', 'les jeunes enfants', 'les adultes'], 1),
                Q('Pour avoir la carte de bibliothèque, il faut…', ['payer 10 $', 'avoir une pièce d’identité', 'téléphoner'], 1)
              ]
            },
            {
              title: 'Exercice 3 — Une petite annonce',
              doc: 'Petite annonce',
              text: 'À VENDRE : vélo pour enfant, rouge, très bon état. 40 $. Idéal pour un enfant de 6 à 9 ans. Appelez Martin le soir après 18 h au 705 555-0142.',
              questions: [
                Q('Le vélo est pour qui ?', ['Un adulte', 'Un enfant', 'Un bébé'], 1),
                Q('Quand peut-on appeler Martin ?', ['Le matin', 'À midi', 'Le soir'], 2)
              ]
            },
            {
              title: 'Exercice 4 — Un message de l’école',
              doc: 'Message',
              text: 'Chers parents,\n\nLe vendredi 12 mars, la classe de Mme Tremblay va au musée des sciences. Le bus part de l’école à 8 h 30 et revient à 15 h. Les enfants doivent apporter un repas froid et une bouteille d’eau. La sortie coûte 5 $.\n\nMerci !',
              questions: [
                Q('Où va la classe ?', ['Au parc', 'Au musée', 'À la piscine'], 1),
                Q('Qu’est-ce que les enfants doivent apporter ?', ['Un repas et de l’eau', 'Un maillot de bain', 'Un livre'], 0)
              ]
            }
          ]
        },
        {
          skill: 'writing', minutes: 30, points: 25, rubric: R.writingA1,
          instructions: 'Deux exercices. Écrivez des phrases simples et complètes.',
          tasks: [
            {
              title: 'Exercice 1 — Remplir une fiche',
              minWords: 20,
              prompt: 'Vous vous inscrivez au centre sportif de votre ville. Écrivez vos informations :\n\nNom — Prénom — Nationalité — Âge — Adresse — Profession — Sports que vous aimez — Jours où vous êtes libre.',
              model: 'Nom : Diallo\nPrénom : Aminata\nNationalité : sénégalaise\nÂge : 28 ans\nAdresse : 45, rue Elm, Sudbury (Ontario)\nProfession : infirmière\nSports que j’aime : la natation et le yoga\nJours libres : le mardi soir et le samedi matin'
            },
            {
              title: 'Exercice 2 — Écrire un message',
              minWords: 40,
              prompt: 'Vous invitez un ami ou une amie à manger chez vous samedi. Écrivez-lui un message (40 à 50 mots) : dites le jour, l’heure, ce que vous allez manger, et demandez-lui de répondre.',
              model: 'Salut Léa,\n\nSamedi soir, je fais un repas chez moi avec des amis. Tu veux venir ? On mange à 19 h. Je prépare une pizza maison et une salade. Pour le dessert, il y a une tarte aux pommes. Mon adresse : 8, rue Notre-Dame. Tu peux me répondre avant jeudi ?\n\nÀ bientôt,\nKarim'
            }
          ]
        },
        {
          skill: 'speaking', minutes: 17, points: 25, rubric: R.speakingA1,
          instructions: 'L’épreuve a trois parties. Lisez les sujets des parties 2 et 3 et préparez-vous (10 minutes), puis enregistrez chaque partie.',
          prep: 'Préparation : environ 10 minutes pour les parties 2 et 3. La partie 1 se fait sans préparation.',
          tasks: [
            {
              title: 'Partie 1 — Entretien dirigé (1 minute)',
              seconds: 60,
              prompt: 'L’examinateur vous pose des questions sur vous. Présentez-vous : votre nom, votre âge, votre pays, votre travail ou vos études, votre famille, vos loisirs.',
              hints: ['Je m’appelle…', 'J’ai … ans.', 'J’habite à…', 'Je suis…', 'J’aime…'],
              model: 'Bonjour ! Je m’appelle Daniel. J’ai trente-deux ans et je suis mexicain. J’habite à North Bay depuis un an. Je suis mécanicien. Je suis marié et j’ai deux filles. Le week-end, j’aime jouer au soccer et cuisiner.'
            },
            {
              title: 'Partie 2 — Échange d’informations (2 minutes)',
              seconds: 120,
              prompt: 'Posez des questions à l’examinateur à partir de ces mots :\n\nFamille ? — Sport ? — Ville ? — Week-end ? — Animal ? — Travail ?',
              hints: ['Est-ce que vous… ?', 'Où… ?', 'Qu’est-ce que… ?', 'Vous avez… ?'],
              model: 'Vous avez des enfants ? — Est-ce que vous faites du sport ? — Vous habitez dans quelle ville ? — Qu’est-ce que vous faites le week-end ? — Vous avez un chat ou un chien ? — Quel est votre travail ?'
            },
            {
              title: 'Partie 3 — Dialogue simulé (2 minutes)',
              seconds: 120,
              prompt: 'Vous êtes dans un café. Vous commandez une boisson et quelque chose à manger. Vous demandez les prix et vous payez. L’examinateur joue le serveur.',
              hints: ['Bonjour…', 'Je voudrais…', 'C’est combien ?', 'Je peux payer par carte ?', 'Merci, au revoir.'],
              model: '— Bonjour monsieur ! Je voudrais un café au lait, s’il vous plaît.\n— Et avec ça ?\n— Un croissant. C’est combien ?\n— Le café, c’est 3 $, et le croissant 2,50 $.\n— D’accord. Je peux payer par carte ?\n— Bien sûr.\n— Merci beaucoup, bonne journée !'
            }
          ]
        }
      ]
    }]
  });

  // ======================= DELF A2 =======================
  E.tracks.push({
    id: 'delf-a2', group: 'official', name: 'DELF A2', level: 'A2',
    blurb: 'Everyday French: past events, plans and simple exchanges. Each skill out of 25; pass with 50 out of 100.',
    tests: [{
      id: 'delf-a2-1', title: 'DELF A2 — Mock exam 1', kind: 'mock', scoring: 'delf',
      intro: 'A full DELF A2 mock exam: 1 h 40 min of written papers plus the oral. To pass you need 50 out of 100, with at least 5 out of 25 in every skill.',
      sections: [
        {
          skill: 'listening', minutes: 25, points: 25, rate: 0.92,
          instructions: 'Vous allez entendre quatre documents. Lisez les questions, puis écoutez. Vous pouvez écouter chaque document deux fois.',
          parts: [
            {
              title: 'Exercice 1 — Un message de l’agence de voyages',
              script: [
                { s: 'N', t: 'Bonjour madame Ngoy, ici Thomas, de l’agence Voyages Boréal. Votre vol pour Montréal du quinze avril est changé : il part maintenant à onze heures quarante-cinq au lieu de neuf heures. Votre hôtel est confirmé pour trois nuits. Pourriez-vous passer à l’agence avant vendredi pour signer les documents ? Nous sommes ouverts jusqu’à dix-sept heures trente. Merci et bonne journée.' }
              ],
              questions: [
                Q('Qu’est-ce qui a changé ?', ['La date du vol', 'L’heure du vol', 'Le nom de l’hôtel'], 1),
                Q('Le vol part maintenant à…', ['9 h', '11 h 45', '17 h 30'], 1),
                Q('Que doit faire Mme Ngoy ?', ['Rappeler l’hôtel', 'Aller à l’agence avant vendredi', 'Payer en ligne'], 1)
              ]
            },
            {
              title: 'Exercice 2 — À la radio : une activité ce week-end',
              script: [
                { s: 'N', t: 'Ce week-end, le Festival d’hiver de Sudbury vous attend au parc Bell ! Samedi, de dix heures à seize heures, venez patiner sur le lac et goûter la tire d’érable. Dimanche, il y a un concours de sculptures sur neige pour toute la famille. L’entrée est gratuite pour les enfants de moins de douze ans ; pour les adultes, c’est cinq dollars. Attention, le stationnement est fermé : prenez l’autobus numéro un.' }
              ],
              questions: [
                Q('Samedi, on peut…', ['faire du ski', 'patiner sur le lac', 'visiter un musée'], 1),
                Q('Qui ne paie pas l’entrée ?', ['Les enfants de moins de 12 ans', 'Les étudiants', 'Tout le monde'], 0),
                Q('Comment conseille-t-on de venir ?', ['En voiture', 'À vélo', 'En autobus'], 2)
              ]
            },
            {
              title: 'Exercice 3 — Une conversation entre collègues',
              script: [
                { s: 'Lucas', t: 'Salut Inès ! Tu as passé de bonnes vacances ?' },
                { s: 'Inès', t: 'Oui, super ! Je suis allée en Gaspésie avec ma sœur. On a fait du camping pendant une semaine.' },
                { s: 'Lucas', t: 'Il a fait beau ?' },
                { s: 'Inès', t: 'Les trois premiers jours, il a plu tout le temps ! Après, il a fait très chaud. On a vu des baleines, c’était magnifique.' },
                { s: 'Lucas', t: 'Moi, je pars en juillet. Je vais visiter Québec avec mes parents.' }
              ],
              questions: [
                Q('Avec qui Inès est-elle partie ?', ['Avec sa sœur', 'Avec ses parents', 'Avec Lucas'], 0),
                Q('Quel temps a-t-il fait au début ?', ['Il a fait chaud.', 'Il a plu.', 'Il a neigé.'], 1),
                Q('Que va faire Lucas en juillet ?', ['Faire du camping', 'Visiter Québec', 'Voir des baleines'], 1)
              ]
            },
            {
              title: 'Exercice 4 — Quatre petites situations',
              instructions: 'Écoutez et dites ce que fait la personne.',
              script: [
                { s: 'N', t: 'Situation un.' },
                { s: 'Homme', t: 'Excusez-moi, je cherche la rue Larch. C’est loin d’ici ?' },
                { s: 'N', t: 'Situation deux.' },
                { s: 'Femme', t: 'Je suis désolée, je ne peux pas venir à la réunion demain. Mon fils est malade.' },
                { s: 'N', t: 'Situation trois.' },
                { s: 'Homme', t: 'Bravo pour ton nouveau travail ! Je suis vraiment content pour toi.' }
              ],
              questions: [
                Q('Situation 1 : l’homme…', ['demande son chemin', 'achète un billet', 'cherche un appartement'], 0),
                Q('Situation 2 : la femme…', ['accepte une invitation', 's’excuse et refuse', 'demande un rendez-vous chez le médecin'], 1),
                Q('Situation 3 : l’homme…', ['félicite quelqu’un', 'remercie quelqu’un', 'se plaint'], 0)
              ]
            }
          ]
        },
        {
          skill: 'reading', minutes: 30, points: 25,
          instructions: 'Lisez les documents puis répondez aux questions.',
          parts: [
            {
              title: 'Exercice 1 — Choisir une activité',
              doc: 'Programme',
              heading: 'Centre communautaire — Activités du printemps',
              text: 'A. Cuisine du monde — Le mardi, 18 h à 20 h. Préparez un plat d’un pays différent chaque semaine. 60 $ pour 6 cours.\n\nB. Randonnée en forêt — Le samedi matin, 9 h. Pour bons marcheurs, 10 km. Gratuit, inscription obligatoire.\n\nC. Club de lecture — Un jeudi sur deux, 19 h. On parle d’un roman en français, niveau facile. Gratuit.\n\nD. Photographie — Le dimanche, 14 h. Apportez votre téléphone ou votre appareil. 15 $ par séance.',
              questions: [
                Q('Amir veut pratiquer son français en parlant de livres. Quelle activité choisit-il ?', ['A', 'C', 'D'], 1),
                Q('Nadia aime marcher et elle ne veut pas payer. Quelle activité choisit-elle ?', ['B', 'C', 'D'], 0),
                Q('Pour quelle activité paie-t-on chaque fois qu’on y va ?', ['A', 'B', 'D'], 2)
              ]
            },
            {
              title: 'Exercice 2 — Un courriel',
              doc: 'Courriel',
              heading: 'Objet : Notre déménagement',
              text: 'Bonjour à tous,\n\nComme vous le savez, Hugo et moi avons quitté Toronto le mois dernier. Nous habitons maintenant à Timmins, parce que Hugo a trouvé un poste à l’hôpital. Notre maison est plus grande que l’appartement de Toronto, et nous avons enfin un jardin ! Les enfants ont commencé l’école lundi ; ils sont un peu timides mais contents.\n\nLe 20 mai, nous organisons une petite fête pour la maison. Si vous voulez venir, dites-le-moi avant le 10 mai pour que je prépare des chambres.\n\nÀ bientôt,\nÉmilie',
              questions: [
                Q('Pourquoi la famille a-t-elle déménagé ?', ['Pour être près de la famille', 'Pour le travail de Hugo', 'Parce que Toronto est trop cher'], 1),
                Q('Comment est la nouvelle maison ?', ['Plus petite que l’appartement', 'Plus grande, avec un jardin', 'Près de l’hôpital'], 1),
                Q('Que doivent faire les amis avant le 10 mai ?', ['Envoyer un cadeau', 'Réserver un hôtel', 'Dire s’ils viennent'], 2)
              ]
            },
            {
              title: 'Exercice 3 — Un article court',
              doc: 'Article',
              heading: 'Moins d’écrans, plus de sommeil',
              text: 'Une étude récente montre que les adolescents dorment en moyenne sept heures par nuit, alors que les médecins conseillent neuf heures. La principale raison ? Le téléphone. Beaucoup de jeunes regardent leur écran au lit, parfois jusqu’à minuit. Les chercheurs conseillent d’arrêter les écrans une heure avant de dormir et de laisser le téléphone hors de la chambre. Selon eux, après deux semaines, les jeunes se sentent moins fatigués et ont de meilleures notes.',
              questions: [
                Q('Combien d’heures les médecins conseillent-ils de dormir ?', ['Sept heures', 'Huit heures', 'Neuf heures'], 2),
                Q('Que conseillent les chercheurs ?', ['Ne plus utiliser de téléphone', 'Arrêter les écrans une heure avant de dormir', 'Se coucher à minuit'], 1),
                Q('Selon l’article, après deux semaines, les jeunes…', ['sont moins fatigués', 'dorment moins', 'utilisent plus leur téléphone'], 0)
              ]
            },
            {
              title: 'Exercice 4 — Un règlement',
              doc: 'Règlement',
              heading: 'Piscine municipale — À savoir',
              text: '• Le bonnet de bain est obligatoire.\n• Les enfants de moins de 8 ans doivent être avec un adulte dans l’eau.\n• Il est interdit de manger au bord de la piscine.\n• Les casiers ferment avec un cadenas : apportez le vôtre ou achetez-en un à l’accueil (4 $).',
              questions: [
                Q('Qu’est-ce qui est obligatoire ?', ['Le bonnet de bain', 'Les lunettes de natation', 'Une serviette'], 0),
                Q('Où peut-on acheter un cadenas ?', ['Au vestiaire', 'À l’accueil', 'Au magasin à côté'], 1)
              ]
            }
          ]
        },
        {
          skill: 'writing', minutes: 45, points: 25, rubric: R.writingA2,
          instructions: 'Deux exercices. Écrivez 60 à 80 mots pour chaque exercice.',
          tasks: [
            {
              title: 'Exercice 1 — Raconter un événement',
              minWords: 60,
              prompt: 'Le week-end dernier, vous avez fait une sortie (un concert, un match, une excursion…). Vous écrivez à un ami sur votre blogue pour raconter : où vous êtes allé(e), avec qui, ce que vous avez fait et ce que vous avez pensé de cette sortie. (60 à 80 mots)',
              model: 'Samedi dernier, je suis allée au match de hockey des Wolves avec mon frère et deux collègues. Nous avons pris le bus et nous sommes arrivés une heure avant le match pour manger une poutine. L’ambiance était incroyable : tout le monde chantait ! Notre équipe a gagné quatre à deux. Après, nous sommes allés boire un chocolat chaud au centre-ville. C’était une très belle soirée, et je veux y retourner le mois prochain.'
            },
            {
              title: 'Exercice 2 — Répondre à une invitation',
              minWords: 60,
              prompt: 'Votre collègue Mathieu vous écrit : « Samedi prochain, je fête mes 40 ans au restaurant Le Rendez-vous, à 19 h. Tu viens ? » Vous ne pouvez pas venir. Vous lui répondez : vous le remerciez, vous expliquez pourquoi vous ne pouvez pas venir et vous proposez de le voir un autre jour. (60 à 80 mots)',
              model: 'Bonjour Mathieu,\n\nMerci beaucoup pour ton invitation, c’est très gentil ! Malheureusement, je ne peux pas venir samedi soir : mes parents arrivent du Maroc ce jour-là et je dois aller les chercher à l’aéroport de Toronto. Je suis vraiment désolé de rater ta fête. Est-ce qu’on peut déjeuner ensemble la semaine prochaine, mardi ou mercredi ? Je t’invite pour fêter ton anniversaire.\n\nBonne fête en avance !\nYoussef'
            }
          ]
        },
        {
          skill: 'speaking', minutes: 18, points: 25, rubric: R.speakingA2,
          instructions: 'L’épreuve a trois parties. Préparez les parties 2 et 3 (10 minutes), puis enregistrez chaque partie.',
          prep: 'Préparation : environ 10 minutes pour les parties 2 et 3.',
          tasks: [
            {
              title: 'Partie 1 — Entretien dirigé (1 à 2 minutes)',
              seconds: 120,
              prompt: 'Présentez-vous : parlez de vous, de votre famille, de votre travail ou de vos études, de vos goûts et de votre vie au Canada.',
              hints: ['Depuis…', 'Avant, je…', 'Ce que j’aime, c’est…', 'Plus tard, je vais…'],
              model: 'Je m’appelle Priya, j’ai vingt-six ans et je viens d’Inde. J’habite à Sault-Sainte-Marie depuis deux ans. Avant, j’étudiais l’informatique à Delhi ; maintenant, je travaille dans une banque. J’habite avec mon mari. J’adore la nature ici : en été, nous faisons du canot sur le lac Supérieur. L’année prochaine, je vais commencer une maîtrise.'
            },
            {
              title: 'Partie 2 — Monologue suivi (2 minutes)',
              seconds: 120,
              prompt: 'Sujet : Racontez votre dernier voyage ou vos dernières vacances. Où êtes-vous allé(e) ? Avec qui ? Qu’avez-vous fait ? Qu’est-ce que vous avez aimé ou pas aimé ?',
              hints: ['L’année dernière…', 'D’abord… ensuite… enfin…', 'C’était…', 'J’ai beaucoup aimé…'],
              model: 'L’été dernier, je suis allé à Vancouver avec un ami. Nous avons pris l’avion et nous sommes restés une semaine. D’abord, nous avons visité le parc Stanley à vélo. Ensuite, nous sommes allés à Whistler pour faire de la randonnée. Il a fait beau tous les jours. J’ai beaucoup aimé les montagnes et la mer, mais l’hôtel était très cher. Je veux y retourner avec ma famille.'
            },
            {
              title: 'Partie 3 — Exercice en interaction (3 à 4 minutes)',
              seconds: 210,
              prompt: 'Vous voulez acheter un cadeau pour l’anniversaire d’un ami. Vous êtes dans un magasin. Vous expliquez ce que vous cherchez, vous demandez des conseils et les prix, et vous choisissez. L’examinateur joue le vendeur.',
              hints: ['Je cherche un cadeau pour…', 'Qu’est-ce que vous me conseillez ?', 'Vous l’avez en bleu ?', 'C’est un peu cher…', 'Je le prends.'],
              model: '— Bonjour, je cherche un cadeau pour un ami. Il a trente ans et il aime le sport.\n— Nous avons de beaux sacs de sport, ou une montre pour courir.\n— La montre, c’est combien ?\n— 120 $.\n— C’est un peu cher pour moi. Vous avez quelque chose à moins de 60 $ ?\n— Ce sac est à 55 $.\n— Il est joli ! Vous l’avez en bleu ? … Parfait, je le prends. Vous pouvez faire un paquet cadeau ?'
            }
          ]
        }
      ]
    }]
  });
})();
