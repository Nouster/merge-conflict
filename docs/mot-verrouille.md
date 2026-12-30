# Mot verrouillé : document de référence

État : **figé le 26/12/2026 à 12:21**, validé par Momo (règles à 11:47, game feel de 11:52 à 11:59, défilement à 12:21).
Maquette de référence : https://claude.ai/artifact/WGGom4jaegJLYNCbV9bt8o (vrai jeu, mots inventés).
En cas de doute, ce document l'emporte sur la maquette et sur l'historique (`DECISIONS.md`).

## 1. But

Un mot de la grille est en conflit. On ne peut pas l'écrire tant que les mots qui le croisent ne sont pas trouvés. La récompense est de pouvoir l'écrire.

## 2. Où il apparaît

| Grille du niveau 1 | Contenu | Barre |
|---|---|---|
| 1 et 2 | aucun mot verrouillé | |
| 3 et 4 | 1 mot verrouillé, 2 mots clés | 0, 50, 100 % |
| 5 | 1 mot verrouillé, 3 mots clés (2 si la grille ne le permet pas) | 0, 33, 66, 100 % |

- Un seul mot verrouillé par grille.
- Rien dans les niveaux 2 et 3 pour l'instant. Rien dans le Hotfix ni dans les examens.
- Aujourd'hui, 8 grilles 5 sur 10 acceptent 3 mots clés. Restent à 2 : `securite-1-5` et `spring-1-5`.

## 3. Choix du mot (vérifié automatiquement)

1. Les mots clés sont **tous** les mots qui croisent le mot verrouillé : 2 ou 3, jamais plus.
2. **Les cascades de 4 mots et plus restent libres** : un mot croisé par 4 mots ou plus n'est jamais verrouillé et n'est jamais un mot clé.
3. Une case dorée (merge final) est permise dans le mot verrouillé.
4. Aucune exception.

À égalité de mots clés, le mot le plus long est pris. Dans les grilles croisées (30 mots et plus), un mot vertical de 7 lettres ou plus passe après les autres : il ne tient pas entier sur un petit téléphone. L'ancienne idée des « grilles rares » est abandonnée.

Les 30 grilles 3, 4 et 5 du niveau 1 respectent ces règles (compté le 26/12 sur `7a410c8`). La validation des grilles (`npm run validate`) doit échouer si une règle est cassée, y compris pour une nouvelle branche.

## 4. Déroulement

1. **Ouverture** : le mot est couvert par la barre, avec le cadre rouge, `<<<<<<< HEAD` et `>>>>>>> main`. Ses cases sont vides : aucune lettre fausse. Au repos, rien ne bouge.
2. **Mot sélectionné** : son indice est caché. La barre d'indice affiche « Conflit : trouve » et un bouton par mot clé, qui y mène. Sur téléphone avec 3 mots clés : « Trouve ». Dans la liste, l'indice est remplacé par « verrouillé ». Les cases des mots clés sont colorées.
3. **Mot clé trouvé, pas le dernier** : la barre avance et le cadre tremble. Le cadre, HEAD et main restent entiers.
4. **Dernier mot clé** : le mot devient accessible **dès la validation**, sans attendre l'animation, et son indice est visible. La barre va à 100 %, puis tout part d'un coup. **Aucun message.**
5. **Aucune sélection automatique** : le joueur va lui-même sur le mot libéré.
6. **Mot libéré trouvé** : points normaux. HEAD et main reviennent aux deux bouts du mot, se rejoignent au milieu, puis « ✓ resolved » s'affiche brièvement. Jamais « merged », réservé au merge final.

## 5. Animation « Chargement »

- Barre sombre, remplissage vert rayé, pourcentage dans la case libre la plus proche du milieu.
- Le contour doré reste visible sur la barre quand une case dorée est dessous.
- La barre avance **pendant la pipeline** du mot clé, quand celle-ci passe sur le croisement (rang de la case × 110 ms + 120 ms). Aucune pause ajoutée. Avancée : 460 ms, en dépassant un peu sa valeur.
- Deux mots clés trouvés coup sur coup : la deuxième avancée attend la fin de la première.
- Dernier mot clé : montée à 100 % (370 ms), **arrêt complet de 110 ms**, sans mouvement ni son, puis la barre se referme (700 ms).
- Souffle : les cases voisines sautent **sans changer de couleur**. Seul le mot libéré s'illumine en vert. Grilles 3 et 4 : cases à 2 cases de distance environ. Grille 5 : toute la grille.
- Fin du mot libéré : HEAD et main se rejoignent en 380 ms, à la fin de la pipeline, puis « ✓ resolved » pendant 560 ms. Moins d'une seconde.
- Si le mot est trouvé avant la fin de l'explosion, l'explosion est interrompue proprement.
- Animations réduites : la barre change de valeur sans mouvement, puis disparaît en fondu (250 ms). « ✓ resolved » reste 900 ms, immobile.
- Vibrations : 35-25-15 ms à chaque étape, 60-30-90 ms à la libération, 20 ms quand HEAD et main se touchent, 30 ms au refus.

### Garder la barre à l'écran

- Seulement si la barre est coupée ou cachée : **un seul défilement doux** (280 ms), du minimum nécessaire, dès la validation. La barre avance une fois le défilement fini. Mot plus haut que l'écran : on le centre.
- **Pas de retour programmé** : sur téléphone, la vue revient sur la case active dès que le joueur écrit ou choisit une case. Pendant l'animation, ce retour est suspendu.
- Le joueur est prioritaire : s'il touche l'écran, fait défiler ou écrit, le défilement s'arrête.
- Animations réduites : saut direct, sans mouvement.
- Réservé au mot verrouillé. Les autres animations ne déplacent pas la vue (choix de Momo pour le cherry-pick : « the view never scrolls by itself »).
- Mesuré sur les 30 grilles 3 à 5 du niveau 1 (68 mots clés) : barre coupée 2 fois sur 390×844, 9 sur 390×664, 11 sur 1280×720.

## 6. Sons

- **Mot clé** (`lktear`) : même motif de 3 notes, plus aigu à chaque mot clé, qui reste en suspens. Avec 2 mots clés, on joue le 1er et le 3e motif.
- **Explosion** (`lkblow`) : l'accord qui résout le motif, en mi bémol, différent des accords de cascade et du merge final.
- **HEAD et main se touchent** (`lkjoin`) : deux notes courtes.
- **Refus** : le son d'erreur du jeu (`err`).

## 7. Cas limites

- Écrire dans le mot verrouillé, le valider, y utiliser Debug ou un cherry-pick : refusé. Le cadre tremble et les boutons des mots clés grossissent un instant. Aucune erreur comptée, aucun ◆ dépensé, combo intact.
- Case partagée : on peut l'écrire depuis le mot clé.
- Partie reprise : l'avancement se déduit des mots clés déjà trouvés, sans rejouer l'animation.
- Accessibilité : l'avancement et la libération sont annoncés au lecteur d'écran. Boutons des mots clés de 44 px de haut au minimum (48 px visés, voir `docs/boutons.md`), jamais la couleur seule.

## 8. Ce qui ne change pas

- Les cascades, leurs points et leurs animations. Le mot libéré reste **hors cascade** : il n'en déclenche pas quand on le trouve.
- Le barème et le score maximal : ni ×3, ni ◆, ni bonus.
- Le combo, le merge final et les checks de fin de grille.
- La signature du conflit : cadre rouge, HEAD, main.
- Pas de scintillement, pas de texte d'aide permanent.

## 9. Code de référence (maquette, hors dépôt)

Dans `/mnt/project-files/cases-speciales/mot-verrouille/`, comparé au commit `7a410c8` :
- `lockfx.ts` : dessin et animations. Ne reprendre que « Chargement » (`BAR`), les 4 autres pistes ne servent plus.
- `game.diff`, `audio.diff`, `style.diff` : règles, sons, styles. Les parties marquées `MAQUETTE` sont à réécrire proprement.
- `compte.py` : règles de la partie 3, à reprendre dans `npm run validate`.
- `main.ts` et les grilles inventées ne vont pas dans le jeu.

À décider par le développeur : où ranger le mot verrouillé dans les données d'une grille. Si plusieurs mots conviennent, la maquette prend le plus long.

## 10. Hors de ce document

- Animations par univers du Setup (dont « Fenêtre plantée » pour l'univers 98, avec un message d'erreur à la place des lettres fausses) : fil dédié.
- Autres systèmes de défi (bug qui s'étend, autre idée de Momo).

## 11. Tests attendus

- Unitaires : règles de la partie 3 sur toutes les grilles ; grille fautive refusée ; score maximal inchangé.
- Playwright, ordinateur et téléphone : 2 et 3 mots clés, refus sans pénalité, reprise de partie, animations réduites, grilles 1 et 2 sans mot verrouillé, cascade de 4 mots intacte, écriture possible dès le dernier mot clé validé, sélection inchangée à la libération, « ✓ resolved » seulement quand le mot est trouvé, barre ramenée à l'écran sur un petit téléphone et défilement annulé au toucher.

## Changer ce document

Toute modification passe par l'accord de Momo, puis par ce document, avant le ticket et le code.
