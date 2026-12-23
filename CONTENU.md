# Charte du contenu Melokordia

Le contenu doit être irréprochable : exact, utile, adulte. Les tests `src/engine/qualite.test.ts` en vérifient une partie ; le reste se vérifie à la relecture.

## Ton
- Coach calme et précis. Phrases pleines, vocabulaire juste, tutoiement.
- Pas de point d'exclamation, pas de « bravo », « oups », « super ». Un retour dit si c'est juste ou non, et pourquoi.
- Le design (mascotte, stickers) reste ludique ; le texte, lui, ne prend jamais l'élève pour un enfant.

## Toute règle porte sa raison
- Une consigne sans « pourquoi » est incomplète. Si on écrit « fais X », on écrit aussi pourquoi (mécanique, acoustique, musique).
- Une exception à une règle est expliquée, pas seulement signalée (ex. case 4 au lieu de 5 entre les cordes 3 et 2).
- Avant d'écrire un « pourquoi », le vérifier : un faux raisonnement est pire que pas de raisonnement.

## Exercices
- Pas de questions évidentes ni de par cœur pur (« touche la rosace »). Préférer un cas concret à diagnostiquer, ou une lecture de schéma qui sert à jouer.
- Une question sert à jouer de la guitare, jamais à connaître l'application : pas de question sur ses couleurs, ses flèches ou ses cases.
- Rien à recopier : la réponse n'est ni affichée au-dessus, ni donnée par la consigne. Un motif se retrouve à l'oreille et n'a pas été montré dans la leçon ; le schéma d'un accord n'est proposé qu'après une erreur.
- Avant de garder une question : « qu'est-ce que l'élève saura mieux faire sur sa guitare après y avoir répondu ? ». Sans réponse claire, on la remplace.
- La bonne réponse ne se devine pas à sa longueur (testé) : elle tient en quelques mots, comme les autres, et son raisonnement va dans l'explication.
- Un indice fait réfléchir ; il ne renvoie pas à une étape précédente.
- Pas d'exercice à réponse arbitraire (remettre dans l'ordre des numéros, etc.).
- Chaque exercice : une explication d'au moins une phrase construite, un indice, et une raison pour chaque mauvaise réponse.

## Séries d'entraînement (`src/engine/series.ts`)
- Une question ne porte que sur ce que les leçons terminées ont enseigné (mode Débutant) ; dans les autres modes, sur les notions du parcours et les accords cochés. Toute question générée passe par `series.test.ts`.
- Elle se comprend seule : pas de renvoi à une leçon, une étape ou un schéma qui n'est pas à l'écran.
- À l'oreille, le nom des accords n'est montré qu'après la réponse, y compris pour un lecteur d'écran (testé). Chaque réponse possible revient aussi souvent que les autres, sinon on finit par deviner. Les accords écoutés sont toujours ceux de base, même décochés : on ne les joue pas.
- Pas d'XP : le temps compte, ainsi que les accords placés sans erreur au premier passage.

## Séance de travail (`src/content/travail.ts`, `src/engine/travail.ts`)
- Chaque nouvelle leçon où l'on joue a au moins un exercice de travail (testé). Un nouvel accord reçoit les siens automatiquement.
- Un exercice se répète guitare en main et n'est pas la copie de la pratique de la leçon : il va plus loin.
- Jouer passe avant répondre : chaque thème a au moins quatre exercices guitare en main, choisis librement dans la page Exercices (testé). Une nouvelle leçon en apporte au moins deux si la matière s'y prête.
- Son critère de réussite se constate sans aide : un nombre de fois, une durée, un résultat audible. C'est l'élève qui juge.
- Pendant le minuteur, l'écran se regarde les mains prises : le schéma et le temps ensemble, le but juste en dessous. Un nouveau schéma doit tenir au-dessus du temps en 390 × 844 et en 360 × 640. Les consignes se lisent avant.
- Un exercice qui enchaîne des accords ou des cordes précises montre sa grille (`grille`), pas seulement son rythme : c'est elle qui s'allume pendant le jeu et que l'application peut accompagner. Avec un capodastre, ajouter `seul`, sinon l'accompagnement sonne plus grave que l'élève.
- Chaque leçon d'accords se termine par une grille à jouer qui contient le nouvel accord et seulement des accords déjà vus (testé) : apprendre un accord sert à faire de la musique tout de suite.
- Un exercice dont la consigne change en route est découpé en étapes (`stages`) : le schéma et le son suivent l'étape en cours, et le raisonnement va dans `why`. S'il ne fait que répéter une grille, une illustration `grille` suffit.
- Aux doigts, le nom de chaque doigt de la main qui gratte est écrit en entier, jamais p, i, m, a (`doigts` sur une grille) : pouce sur la basse, index, majeur et annulaire sur les cordes 3, 2 et 1. Les chiffres 1 à 4 restent réservés à la main qui appuie. Écrire « accord majeur » dès que « majeur » pourrait être pris pour le doigt.
- Un geste d'écart ou de barré s'apprend en case 5, où la corde est plus souple, puis descend vers la tête.
- La séance est recommandée, jamais obligatoire. Elle donne de l'XP selon le temps joué (un point par demi-minute, une fois par jour et par exercice) : le même pour « acquis » et « à retravailler », sinon l'élève n'a plus intérêt à se juger honnêtement.

## Exactitude
- Accords : la note la plus grave est la fondamentale, et seules les notes de l'accord sont jouées (testé).
- Les notes sont écrites avec `{s1}`…`{s6}`, `{c:Em}` et `{n:5}` (0 = Do, 5 = Fa) pour respecter la notation choisie (Do/C).
- Toute affirmation musicale ou technique est vérifiée avant publication.

## Morceaux
- Domaine public seulement, air et paroles : l'auteur de chaque texte est vérifié, et une adaptation française récente ne l'est presque jamais. Dans le doute, on ne donne que l'air.
- Chaque grille chantée a ses paroles mesure par mesure et la première note du chant (testé). Les notes d'un air sont comparées à une source avant d'être écrites, puis figées dans un test.
- Sources : « Au clair de la lune », « À la claire fontaine » et l'Hymne à la joie, partitions de Wikipédia ; « Drunken Sailor » et « Amazing Grace », transcriptions de thesession.org. L'air du milieu d'« Au clair de la lune » vient de la partition ; ses accords ({c:D}, {c:Am}, {c:D}, {c:D}) sont choisis d'après les notes chantées.

## Règles du cahier des charges (à respecter aussi)
- Tout ce qui est visuel (position, geste, pièce, schéma) est montré par une illustration, ou répondu en touchant le dessin.
- On n'évalue jamais ce qui n'a pas été enseigné à l'écran.
- Pas de question dont la réponse se lit sur l'image ou se recopie de la leçon.
- Un minuteur seulement pour jouer en boucle (rythmes, changements d'accord, grille).
- Les schémas montrent toujours le manche debout, tête en haut, corde 6 à gauche, corde 1 à droite. Seule exception : la tablature, écrite comme partout (corde 1 en haut), jamais reflétée pour un gaucher.
- Français simple : tout terme technique (demi-ton, tonalité, BPM, contretemps…) est expliqué la première fois qu'il apparaît.

## Clarté
- Un mot, une chose : la frette est le métal, « la grosse barre du haut » est le sillet, le barré est l'index couché (testé).
- Le long du manche, on va « vers la caisse » ou « vers la tête ». « Monter » et « descendre » sont réservés aux notes et à la main qui gratte (testé).
- Aucun code à deviner : cordes, doigts et basses sont écrits en clair, et chaque schéma de rythme porte sa légende.
- Tout nouveau terme technique entre dans `src/content/lexique.ts` : il s'affiche alors sous « Un mot t'échappe ? » et dans l'Explorateur.

## Progression
- Un badge ou une maîtrise récompense ce qui a été joué guitare en main, jamais une bonne réponse à l'écran ni une leçon seulement parcourue.
- Accord maîtrisé : un exercice qui le contient, jugé acquis, lors de deux jours différents.
- Un chiffre que l'élève compte (changements en une minute) est gardé et comparé à ses essais précédents, jamais à ceux des autres.
