---
mot: THEIRS
titre: theirs
niveau: 2
voir_aussi: [OURS, CONFLIT, MERGE, REBASE]
docs:
  - titre: Documentation Git – git checkout
    url: https://git-scm.com/docs/git-checkout
defis:
  - affirmation: "`theirs` désigne toujours le travail d'un collègue."
    reponse: faux
    explication: "Elle désigne la branche qu'on intègre ; en rebase, ce sont tes propres commits."
    phrase: "Oublier que pendant un `rebase`, « theirs » est ton propre travail."
  - affirmation: "`git checkout --theirs fichier` garde la version de l'autre branche."
    reponse: vrai
    explication: "Pendant un conflit, elle remplace la tienne."
    phrase: "Inversé pendant un rebase."
---

## Définition

**`theirs`** désigne, dans un conflit, **le côté qu'on intègre** : la version de l'autre branche. `git checkout --theirs fichier` la choisit et écarte la tienne.

## Analogie

Tu recopies la réponse du voisin plutôt que la tienne.

## En pratique

```bash
git merge idee                    # conflit sur app.js
git checkout --theirs app.js      # prend la version de idee
git add app.js && git commit
```

## Pièges courants

- Oublier que pendant un `rebase`, « theirs » est ton propre travail.
- Prendre `theirs` sur tout un dossier sans relire : on écrase peut-être des correctifs.

## À retenir

- Côté de la branche intégrée.
- Inversé pendant un rebase.
