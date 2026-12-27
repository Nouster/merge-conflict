---
mot: "MARKER"
titre: "Marqueur de conflit"
niveau: 2
voir_aussi: [UNMERGED, MERGETOOL]
docs:
  - titre: "Documentation Git – Marqueur de conflit"
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "Git retire les marqueurs au moment du commit."
    reponse: faux
    explication: "C'est à toi de les retirer."
    phrase: "Valider un fichier avec ses marqueurs."
  - affirmation: "`git diff --check` en signale les restes."
    reponse: vrai
    explication: "Ils encadrent les deux versions."
    phrase: "Ils encadrent les deux versions."
---

## Définition

Les **marqueurs** `<<<<<<<`, `=======` et `>>>>>>>` **encadrent les deux versions** en conflit.

## Analogie

Des signets qui bornent le passage disputé.

## En pratique

```bash
git diff --check
git grep "^<<<<<<<"
```

## Pièges courants

- Valider un fichier avec ses marqueurs.
- Supprimer un côté sans le lire.

## À retenir

- Ils encadrent les deux versions.
- On les retire en résolvant.
