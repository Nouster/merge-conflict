---
mot: SQUASH
titre: Squash
niveau: 3
voir_aussi: [REBASE, AMEND, PULLREQUEST]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "On peut squasher des commits déjà sur `main` sans risque."
    reponse: faux
    explication: "L'historique partagé est réécrit."
    phrase: "Squasher des commits déjà sur `main` : l'historique partagé est réécrit."
  - affirmation: "« Squash and merge » réunit tous les commits d'une branche en un seul."
    reponse: vrai
    explication: "Sur GitHub, à la fusion."
    phrase: "`rebase -i` ou « Squash and merge »."
---

## Définition

**Squasher**, c'est fusionner plusieurs commits en un seul. On le fait avec un **rebase interactif** (`git rebase -i`) en remplaçant `pick` par `squash` (ou `s`), ou au moment de fusionner une pull request avec « Squash and merge ». L'historique reste lisible : un commit par fonctionnalité au lieu de « wip », « fix », « fix 2 ».

## Analogie

Recopier un brouillon raturé en une seule version propre avant de rendre sa copie.

## En pratique

```bash
git rebase -i HEAD~3
# Dans l'éditeur :
#   pick   a1b2c3 feat(panier): total TTC
#   squash d4e5f6 fix typo
#   squash 789abc fix tests
git log --oneline -1              # un seul commit, message à réécrire
git push --force-with-lease       # la branche a été réécrite
```

## Pièges courants

- Squasher des commits déjà sur `main` : l'historique partagé est réécrit.
- Tout squasher en un seul commit géant qui mélange plusieurs sujets.
- Oublier de réécrire un message clair pour le commit final.

## À retenir

- Plusieurs commits deviennent un seul.
- `rebase -i` ou « Squash and merge ».
- Seulement sur sa propre branche, avant fusion.
