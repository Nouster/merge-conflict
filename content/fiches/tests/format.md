---
mot: FORMAT
titre: "Format"
niveau: 1
voir_aussi: [LINT, LINTER, IDE]
docs:
  - titre: "Documentation Prettier"
    url: https://prettier.io/docs/
defis:
  - affirmation: "La CI peut vérifier la présentation avec `--check`."
    reponse: vrai
    explication: "L'option signale sans modifier."
    phrase: "La CI peut le vérifier avec `--check`."
  - affirmation: "Mélanger reformatage massif et logique facilite la revue."
    reponse: faux
    explication: "Le vrai changement se perd dans le bruit."
    phrase: "Mélanger reformatage massif et changement de logique dans la même revue."
---

## Définition

Le format du code est **sa présentation** : indentation, espaces, retours à la ligne. Un outil de formatage l'uniformise pour que les relectures portent sur le fond.

## Analogie

La mise en page d'un journal : la même partout, pour lire sans être distrait.

## En pratique

```bash
npx prettier --check .   # signale les fichiers mal présentés
npx prettier --write .   # les corrige
```

## Pièges courants

- Mélanger reformatage massif et changement de logique dans la même revue.
- Confondre formateur et linter : le second cherche aussi des erreurs probables.

## À retenir

- Le formateur ne change pas le comportement.
- La CI peut le vérifier avec `--check`.
