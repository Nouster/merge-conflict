---
mot: ONTO
titre: --onto
niveau: 3
voir_aussi: [REBASE, BASE, CHERRYPICK, BRANCHE]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`git rebase --onto` fait la même chose que `git rebase`."
    reponse: faux
    explication: "Il permet de choisir à la fois le point de départ et la destination."
    phrase: "Se tromper d'ordre des arguments : on rejoue trop ou trop peu de commits."
  - affirmation: "`--onto` sert à déplacer une branche créée sur la mauvaise base."
    reponse: vrai
    explication: "On rejoue seulement ses propres commits ailleurs."
    phrase: "Pour déplacer un morceau d'historique."
---

## Définition

**`git rebase --onto nouvelle ancienne branche`** rejoue **seulement les commits situés après `ancienne`**, jusqu'à `branche`, **par-dessus `nouvelle`**. Il permet de déplacer une branche créée à partir de la mauvaise base.

## Analogie

Déménager une pièce d'une maison à une autre : on ne prend pas tout le bâtiment.

## En pratique

```bash
git rebase --onto main idee-a idee-b
# rejoue les commits de idee-b qui suivent idee-a, par-dessus main
git log --oneline --graph main idee-b
```

## Pièges courants

- Se tromper d'ordre des arguments : on rejoue trop ou trop peu de commits.
- Utiliser `--onto` sur une branche déjà partagée : les hash changent.

## À retenir

- Nouvelle base, ancienne base, branche.
- Pour déplacer un morceau d'historique.
