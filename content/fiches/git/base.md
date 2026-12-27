---
mot: BASE
titre: Base
niveau: 2
voir_aussi: [REBASE, ANCESTOR, PARENT, MERGE]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "Un rebase ne change pas la base d'une branche."
    reponse: faux
    explication: "Il la change : c'est son rôle, la branche est rejouée sur une nouvelle base."
    phrase: "Rebaser une branche déjà partagée : les commits changent de hash et les collègues se retrouvent avec des doublons."
  - affirmation: "Dans `git rebase main`, `main` est la nouvelle base."
    reponse: vrai
    explication: "Tes commits sont rejoués par-dessus ses derniers commits."
    phrase: "Le rebase la déplace."
---

## Définition

La **base** d'une branche est le **commit à partir duquel elle a été créée** ; un **rebase** la change en rejouant les commits ailleurs. Dans une demande de fusion, c'est la **branche qui doit recevoir** les changements.

## Analogie

Les fondations d'un étage : on peut reconstruire l'étage sur une base plus récente.

## En pratique

```bash
git rebase main              # nouvelle base : le dernier commit de main
git log --oneline main..idee # les commits de idee, rejoués sur la nouvelle base
```

## Pièges courants

- Rebaser une branche déjà partagée : les commits changent de hash et les collègues se retrouvent avec des doublons.
- Confondre base et ancêtre commun : après un rebase, ils coïncident.

## À retenir

- Point de départ d'une branche.
- Le rebase la déplace.
