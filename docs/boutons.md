# Boutons : règles communes

Référence pour tout écran nouveau ou retouché. Maquette validée le 25/12/2026 : planches `Boutons` du canvas « Merge Conflict · maquette des animations ». Les écrans existants ne sont pas encore alignés.

## Les 5 modèles

| Modèle | Usage | Forme | Son | Vibration |
|---|---|---|---|---|
| **Principal terminal** | Le geste principal de l'écran | `$ …`, bordure verte, 56 px, 16 px gras | touche « commit » (`keyenter`) | 15 ms |
| **Événement** | Rare : défi, examen | couleur (grade, thème) sur l'icône seule, 48 px | deux clochettes (`branch`) | 30 ms |
| **Secondaire** | Autre action utile | fond gris bordé, 48 px | clic doux (`type`) | aucune |
| **Discret** | Reporter, voir plus | sans fond ni contour, zone de 48 px, environ 24 px d'air autour | aucun | aucune |
| **Risqué** | Ouvre ou confirme une action qui efface | contour rouge pour ouvrir (`type`), rouge plein pour confirmer (`erase`) | selon l'étape | à la confirmation : 40 ms |

## Rentrer à l'accueil : la tuile « Retour aux branches »

Depuis une fin d'écran (fin de grille, promotion, examen refusé, duel introuvable), rentrer à l'accueil passe toujours par la même tuile, et non par un bouton Discret : logo fork de l'onglet Branches (26 x 22 px) et « Retour aux branches », modèle Secondaire sur fond `--bg2`, rayon 10 px (`homeTile` de `src/hometile.ts`). `git switch <branche>` sert seulement à avancer vers une grille ou un examen.

## Examens : carte du boss et pastille « Tenter »

Validé le 01/01/2027 (#808). Règle de couleur : **doré = examen, couleur du grade = grade, blanc = jouer**. « Passer » veut dire passer son tour (intro, tutoriel, course de duel, XP, promotion) ; pour un examen, on écrit « **Tenter** ».

- **Carte du boss** (accueil, `examBoss` de `src/examcard.ts`) : exception approuvée au modèle « Événement ». Sous la carte de HEAD, même largeur ; toute la carte est le bouton. Elle est plus haute que le principal (68 px au minimum), avec une bordure dorée de 2 px et un fond doré léger. Hexagone du boss qui bat, nom de l'épreuve en or, nom du grade dans sa couleur.
- **Pastille** « Tenter ▸ » (« Reprendre ▸ » en pause) : grise (`#3d444d`), 48 px, ronde et sans texte sur la carte jusqu'à 480 px de large. Seule, là où l'hexagone est déjà à l'écran (fin de grille) : `examPill`.
- **Bouton « Examen » de la barre** (#810, `src/careerbar.ts`) : l'hexagone du boss au bout de la ligne de carrière, avec le mot « Examen » dans une pastille dorée. 44 px de haut, il bat avec un halo (fixe en mouvement réduit). Son et vibration du modèle « Événement », même nom accessible et même consigne que la carte du boss. Absent après un refus, tant que l'examen attend.
- Son (`branch`), vibration (30 ms) et appui bleu : ceux du modèle « Événement ».

## Profil et barre : carte des chiffres et ligne de carrière

- **Carte des chiffres** (profil, `keyFigures` de `src/keyfigures.ts`, #822) : toute la carte est un lien vers Stats, avec un chevron. Appui : la carte se tasse légèrement.
- **Ligne de carrière** (`src/careerbar.ts`) : un appui hors de l'avatar et du bouton « Examen » déplie les 13 grades (son `tab`). Panneau ouvert, le premier appui le referme.

## Principal terminal

- Un seul par écran. Pas de bouton vert plein.
- Seule exception : « Merge pull request » sur la carte du merge final (#723), geste signature en vert plein, violet « Pull request merged » une fois pressé.
- Vraie commande git quand elle est exacte, sinon le mot français après `$`. La commande git ne se traduit pas.
- La 2e ligne est facultative : seulement une information que la commande ne donne pas (nom de grille, « 2/5 », score). Elle n'explique jamais la commande.
- Repère à droite : `↵` sur ordinateur, `›` sur téléphone.
- Intro : `$ jouer` garde sa petite taille (96 × 44 px) dans la carte de la pull request, exception validée le 28/12/2026.
- En pleine grille : version compacte sur une ligne (`$ commit`), 48 px.

## Règles communes

- Aucun bouton plus haut ni plus large que le principal (sauf la carte du boss, ci-dessous). Un seul « Événement » à la fois.
- Ordre : principal, événement, secondaire, discret.
- Largeur de 360 px au maximum sur ordinateur.
- Zone tactile de 48 px au minimum, 8 px au minimum entre deux boutons.
- Texte de 16 px. Le bouton grandit avec un texte agrandi ; le texte passe à la ligne sans couper les mots, à 360 px de large compris.
- États : normal, appuyé, grisé, en cours, focus clavier visible. Animations coupées avec `prefers-reduced-motion`.
- Jamais la couleur seule : le texte d'un bouton rouge dit ce qu'il fait.
- Les décors du Setup changent l'habillage, jamais la taille ni la hiérarchie.

## Boutons à icône seule

Réservés aux icônes connues de tous : ✕ (fermer), ← (revenir), ‹ › (précédent, suivant), son coupé ou actif (l'icône montre l'état). Toute autre action porte un texte.

Zone tactile de 48 px, nom lu par les lecteurs d'écran (`aria-label`), place fixe (fermer en haut à droite, revenir en haut à gauche), aucun son.

## Chevron « ça se déplie »

Validé le 28/12/2026. Une pastille ronde avec un chevron veut toujours dire « ça se déplie ici ».

- Un seul composant : `chevron()` dans `src/chevron.ts` (dessin et CSS). Ne pas écrire ▸, ▾, + ou − à la main.
- Octicon `chevron-right` 16 px, pivoté : vers le bas fermé, vers le haut ouvert, rotation de 240 ms (aucune en animations réduites).
- Pastille de 32 px à droite, bleue fermée, dorée ouverte. Toute la ligne reste la zone tactile. Le sens suit `aria-expanded` (ou `details[open]`).
- Sans pastille (`chevron("bare")`) : « Replier » et le rangement du clavier.
- Les ‹ › qui mènent ailleurs et le ▸ « jouer » ne changent pas.

## Interrupteurs

Pour activer ou couper un réglage (Profil) : l'effet est immédiat. Libellé à gauche, interrupteur à droite (`role="switch"`). L'état se lit à la position, pas seulement à la couleur. Zone tactile de 48 px, clic doux (`type`), sans vibration.

## Appui visible

Validé le 26/12/2026 (piste C, « sélection de terminal »), planches `Boutons` du canvas. Le son part au relâchement et se tait sur un iPhone en silencieux : le bouton s'allume dès que le doigt touche.

| Élément (famille de son) | À l'appui |
|---|---|
| Principal `$` (Lancer) | fond `#3fb950` ; texte, `$`, 2e ligne et repère `#010409` |
| Événement | fond `#58a6ff`, texte et icône `#010409` |
| Secondaire, autres réglages (Régler) | fond `#e6edf3`, texte `#0d1117` |
| Risqué, ouverture et confirmation | fond `#ff7b72`, texte `#010409` |
| Discret, ←, ✕, ‹ › (Partir) | fond `rgba(139,148,158,.25)`, texte blanc |
| Explorer (lignes à déplier, onglets, choix) | fond `rgba(88,166,255,.2)`, bordure `#58a6ff`, marge gauche de 4 px `#58a6ff` |

- Allumé au toucher sans transition, tant que le doigt reste ; visible au moins 100 ms sur un appui rapide ; s'éteint en 150 ms.
- Doigt sorti du bouton ou défilement : éteint aussitôt. Entrée et Espace : même effet.
- Grisé, en cours ou protégé contre le double appui : rien.
- Aucun mouvement. Animations réduites : mêmes couleurs, sans fondu.
- Hors modèles, un élément prend l'apparence de sa famille de son. Clavier, cases et « Souder » : inchangés.
- Doit marcher sur Safari iOS (ne pas compter sur `:active` seul).

## Survol à la souris (ordinateur)

Sans son ni mouvement. Principal : fond un peu éclairé, bordure plus vive. Événement, Secondaire, Risqué : bordure et fond éclaircis. Discret : texte blanc et souligné. Grisé : aucune réaction.

## Infobulles

- Seulement si le symbole est incompréhensible seul et si le toucher ne fait rien d'autre. Jamais sur un bouton qui a un texte, ni sur ✕, ←, ‹ ›.
- Toujours le composant d'infobulle existant (compteurs de la grille) : survol à la souris, toucher sur téléphone. Aucune information ne dépend du seul survol. Une infobulle conforme à l'existant ne demande pas de maquette.

## Protection contre le double appui

Un principal qui apparaît là où le joueur vient d'appuyer (par exemple « grille suivante » après `commit`) ne répond qu'après environ 0,6 s. Pendant ce temps, sa commande s'écrit, sa bordure est grise et les appuis sont ignorés sans son. La durée se règle en jouant.

- Une touche Entrée restée enfoncée est ignorée : il faut la relâcher et appuyer de nouveau.
- Animations réduites : la commande s'affiche d'un coup, le même délai s'applique.
- Lecteurs d'écran : le bouton est annoncé comme indisponible pendant le délai (`aria-disabled`).

## Place du principal

- Téléphone : toujours en bas, au-dessus de la barre de gestes, et visible quand le contenu défile.
- Ordinateur : sous le contenu, centré.
- Exception : en pleine grille, « commit » reste dans la barre de définition, au-dessus du clavier.

## Son et vibration

- Une action fait le même son partout. Un seul son par appui.
- Le son du résultat (mot juste, erreur, merge) passe avant celui du bouton.
- Bouton grisé : silence. Les réglages de son et de vibration du joueur sont respectés ; aucune information n'est donnée par le son seul.
- Le clic suit la puce Clavier du Setup. Pas de vibration depuis le web sur iPhone.

## Hors modèles

Clavier, cases, onglets, puces, connexion Google et GitHub (règles des marques) et **gestes signature** (« Souder », pipeline). Un nouveau geste signature doit être maintenu ou animé, et validé un par un par le propriétaire du projet.

## Dans le code

- Tout bouton des 5 modèles se crée avec `button({ model, text, … })` de `src/button.ts`. L'écran choisit le modèle ; taille, couleur, survol, son, vibration et protection contre le double appui viennent avec.
- **Double appui** : la protection se déclenche seule si le joueur vient d'appuyer quand le principal est créé. `guard: true` la force, `guard: false` la retire, `arm()` la relance pour un bouton créé d'avance. La version compacte n'en a pas par défaut.
- **Son du résultat** : `resultSound: true` quand l'action joue tout de suite son propre son.
- **Tailles** : `e2e/boutons*.spec.ts` vérifie le composant sur ordinateur et téléphone. Le balayage QA applique les mêmes règles à chaque écran qui l'utilise.
- **Cliquet** : `npm run check:buttons` échoue dès qu'un bouton est créé sans le composant. La référence (`scripts/buttons-baseline.json`) liste les boutons d'avant et ne peut que baisser : après avoir migré un écran, lancer `npm run check:buttons -- --update`.
- **Exceptions** : un nouvel élément « hors modèles », à icône seule ou un interrupteur porte le commentaire `// hors-modele: raison`, sur sa ligne ou juste au-dessus.
- `src/cmdbutton.ts` (écrans d'examen) est une version antérieure du principal : à remplacer par le composant quand ces écrans seront migrés.
