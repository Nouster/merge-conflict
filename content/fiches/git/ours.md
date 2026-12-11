---
mot: OURS
titre: ours
niveau: 2
voir_aussi: [THEIRS, CONFLIT, MERGE, REBASE]
docs:
  - titre: Documentation Git – git checkout
    url: https://git-scm.com/docs/git-checkout
defis:
  - affirmation: "Dans un rebase, « ours » désigne tes propres commits."
    reponse: faux
    explication: "C'est l'inverse : c'est la branche sur laquelle on rejoue ; tes commits sont « theirs »."
    phrase: "Se tromper de sens pendant un `rebase` : ours et theirs sont inversés."
  - affirmation: "`git checkout --ours fichier` garde la version de la branche courante."
    reponse: vrai
    explication: "Pendant un conflit, il écarte celle de l'autre côté."
    phrase: "Inversé pendant un rebase."
---

## Définition

**`ours`** désigne, dans un conflit, **ton côté** : la version de la branche sur laquelle tu te trouves. `git checkout --ours fichier` la choisit et écarte l'autre.

## Analogie

Tu gardes ta copie du devoir plutôt que celle du voisin.

## En pratique

```bash
git merge idee                    # conflit sur app.js
git checkout --ours app.js        # garde la version de ma branche
git add app.js && git commit
```

## Pièges courants

- Se tromper de sens pendant un `rebase` : ours et theirs sont inversés.
- Choisir un côté sans lire l'autre : on perd peut-être un correctif.

## À retenir

- Côté de la branche courante.
- Inversé pendant un rebase.
