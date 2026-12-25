# Langues du jeu

Le socle multilingue (#526). Le français est la langue de référence ; les autres s'ajoutent à côté, sans rien changer pour lui.

## Ce qui est commun, ce qui est propre à chaque langue

| | Règle |
|---|---|
| Emplacements (branche, niveau, numéro de grille) | Communs. Une grille anglaise occupe un emplacement qui existe en français. |
| Grilles, définitions, fiches, paires « Ne pas confondre » | Propres à chaque langue : une grille ne se traduit pas (croisements), elle est refaite. |
| Notions et grades | Communs : une notion vue en deux langues compte une fois. |
| Examens de promotion | Grade commun. La grille d'examen est faite avec les notions trouvées dans la langue courante. |
| Points | Chaque emplacement compte une fois, avec le meilleur résultat des langues. Un score non français est ramené à l'échelle française (même part du maximum de sa grille). |
| Stickers et Stats | Par emplacement, toutes langues réunies. |
| Accueil (grilles finies, niveaux débloqués, records) et classements | Par langue. |

## Où sont les choses

| | Français | Anglais |
|---|---|---|
| Grilles | `content/git/niveau-1.json` | `content/en/git/niveau-1.json` |
| Fiches | `content/fiches/git/branche.md` | `content/en/fiches/git/branch.md` |
| Paires | `content/confusions.json` | `content/en/confusions.json` |
| Extraits de code des examens | `content/examens.json` | `content/en/examens.json` |
| Grilles générées | `src/grids/git-1.json` | `src/grids/en/en-git-1.json` |
| Textes de l'interface | `src/strings/fr.json` | `src/strings/en.json` |

- **Identifiant d'une grille** : l'emplacement, précédé du code de la langue sauf en français (`git-1-2`, `en-git-1-2`). Les identifiants français ne changent jamais.
- **Identifiant d'une notion** : son mot français. Une fiche d'une autre langue le donne dans son en-tête, toujours, même quand le mot est identique :

  ```yaml
  mot: BRANCH
  notion: BRANCHE   # le mot de la fiche française ; le mot lui-même si la notion n'existe pas en français
  ```

- Les autres champs de l'en-tête gardent leur nom (`titre`, `niveau`, `reponse: vrai`…). Les sections d'une fiche anglaise s'appellent `Definition`, `Analogy`, `In Java` (ou `In practice`), `Common pitfalls`, `Key takeaways`.
- `npm run grids`, `npm run validate`, `npm run grids:sql` et `npm run check:examples` traitent toutes les langues ; `npm run check:branch -- git en` contrôle une branche en anglais.

## Ouvrir une langue

`LANGS` dans `src/langcore.ts` : `preview: true` l'ouvre sur le site de test seulement, `available: true` aux joueurs. Fermée, une langue est ignorée par le jeu, même si son contenu est dans le dépôt, et une fiche manquante n'y est qu'un avertissement.

La langue courante est lue une fois au chargement (`src/lang.ts`) ; `setLang` l'enregistre et recharge la page.

## Textes de l'interface

`t("compare.title")`, `t("compare.card", { mot })`, et `tn("badge.next", n, { branch })` pour un pluriel (`badge.next.one`, `badge.next.other`). Un texte absent d'une langue s'affiche en français ; un test vérifie que chaque langue a les mêmes clés.

## Revenir en arrière

Une version du jeu d'avant les langues relit la sauvegarde sans rien perdre : même format, et les résultats des autres langues y restent sous leurs identifiants (elle additionne simplement leurs points, sans les ramener à l'échelle). La base ne reçoit que des ajouts (`grids.lang`, `lang_leaderboard`).

La migration `_grid_lang` doit rester la plus récente du dossier au moment de la fusion : si `develop` en a reçu d'autres entre-temps, changer sa date.
