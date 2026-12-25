# Boutons : règles communes

Référence pour tout écran nouveau ou retouché. Maquette validée le 25/12/2026 : planches `Boutons` du canvas « Merge Conflict · maquette des animations ». Les écrans existants ne sont pas encore alignés.

## Les 5 modèles

| Modèle | Usage | Forme | Son | Vibration |
|---|---|---|---|---|
| **Principal terminal** | Le geste principal de l'écran | `$ …`, bordure verte, 56 px, 16 px gras | touche « commit » (`keyenter`) | 15 ms |
| **Événement** | Rare : défi, examen | couleur (grade, thème) sur l'icône seule, 48 px | deux clochettes (`branch`) | 30 ms |
| **Secondaire** | Autre action utile | fond gris bordé, 48 px | clic doux (`type`) | aucune |
| **Discret** | Sortir, reporter, voir plus | sans fond ni contour, zone de 48 px, environ 24 px d'air autour | aucun | aucune |
| **Risqué** | Ouvre ou confirme une action qui efface | contour rouge pour ouvrir (`type`), rouge plein pour confirmer (`erase`) | selon l'étape | à la confirmation : 40 ms |

## Principal terminal

- Un seul par écran. Pas de bouton vert plein.
- Vraie commande git quand elle est exacte, sinon le mot français après `$`. La commande git ne se traduit pas.
- La 2e ligne est facultative : seulement une information que la commande ne donne pas (nom de grille, « 2/5 », score). Elle n'explique jamais la commande.
- Repère à droite : `↵` sur ordinateur, `›` sur téléphone.
- En pleine grille : version compacte sur une ligne (`$ commit`), 48 px.
- Hotfix : même bouton en rouge (urgence), son `go` (les deux bips), vibration 40 ms.

## Règles communes

- Aucun bouton plus haut ni plus large que le principal. Un seul « Événement » à la fois.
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

## Survol à la souris (ordinateur)

Sans son ni mouvement. Principal : fond un peu éclairé, bordure plus vive. Événement, Secondaire, Risqué : bordure et fond éclaircis. Discret : texte blanc et souligné. Grisé : aucune réaction.

## Infobulles

- Seulement si le symbole est incompréhensible seul et si le toucher ne fait rien d'autre. Jamais sur un bouton qui a un texte, ni sur ✕, ←, ‹ ›.
- Ouverture au survol à la souris et au toucher sur téléphone (système des compteurs de la grille). Aucune information ne doit dépendre du seul survol.
- Retenues : compteurs de la grille, `✓✓○` et barre de couleurs des stats, « ✓ Verified » du classement.
- Découverte des compteurs : une seule bulle sur la première vraie grille, au premier combo, sous la barre, les quatre compteurs éclairés brièvement : « Score, combo, jetons, erreurs : touche-les pour savoir ce qu'ils veulent dire. » Si la bulle du combo s'affiche au même moment (tutoriel passé), la phrase s'ajoute à la fin de celle-ci.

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

## Points encore ouverts

À trancher avec le propriétaire avant d'aligner les écrans concernés :

1. Choix à égalité (Vrai/Faux, interrupteurs).
2. Éviter la dérive : composant unique et test automatique des tailles.
