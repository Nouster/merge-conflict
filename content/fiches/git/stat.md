---
mot: "STAT"
titre: "Option --stat"
niveau: 2
voir_aussi: [SHORTLOG, PAGER]
docs:
  - titre: "Documentation Git – Option --stat"
    url: https://git-scm.com/docs/git-diff
defis:
  - affirmation: "`git diff --stat` affiche chaque ligne modifiée."
    reponse: faux
    explication: "Il n'affiche qu'un résumé."
    phrase: "Relire un résumé et croire avoir relu le code."
  - affirmation: "`git log` accepte aussi cette option."
    reponse: vrai
    explication: "`--stat` compte les lignes."
    phrase: "`--stat` compte les lignes."
---

## Définition

**`--stat`** résume un diff : **fichiers touchés** et nombre de lignes ajoutées ou retirées.

## Analogie

Le ticket de caisse sans le détail des recettes.

## En pratique

```bash
git diff --stat main
git log --stat -2
```

## Pièges courants

- Relire un résumé et croire avoir relu le code.
- Oublier que les fichiers non suivis n'y figurent pas.

## À retenir

- `--stat` compte les lignes.
- Le détail du code n'est pas affiché.
