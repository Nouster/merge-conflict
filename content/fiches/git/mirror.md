---
mot: MIRROR
titre: Miroir
niveau: 2
voir_aussi: [BARE, CLONE, PUSH, HOTE]
docs:
  - titre: Documentation Git – git clone
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "`git clone --mirror` fait la même chose que `git clone`."
    reponse: faux
    explication: "Il copie aussi toutes les références (branches, tags, suivis) et crée un dépôt nu."
    phrase: "Pousser un miroir vers le mauvais dépôt : il écrase ce qui s'y trouve."
  - affirmation: "`git push --mirror` écrase les références de la destination."
    reponse: vrai
    explication: "Y compris celles qui n'existent plus à la source."
    phrase: "Pour sauvegarder ou migrer."
---

## Définition

Un **miroir** est une **copie exacte** d'un dépôt : toutes les branches, tags et références. `git clone --mirror` en crée un, `git push --mirror` le recopie ailleurs. Il sert à **sauvegarder** ou **migrer**.

## Analogie

Un double parfait d'un classeur, avec ses onglets et sa numérotation.

## En pratique

```bash
git clone --mirror https://github.com/equipe/projet.git
cd projet.git
git push --mirror https://gitlab.com/equipe/projet.git
```

## Pièges courants

- Pousser un miroir vers le mauvais dépôt : il écrase ce qui s'y trouve.
- L'utiliser comme dépôt de travail : il est nu.

## À retenir

- Copie exacte, branches et tags compris.
- Pour sauvegarder ou migrer.
