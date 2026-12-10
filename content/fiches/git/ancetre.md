---
mot: ANCETRE
titre: Ancêtre commun
niveau: 2
voir_aussi: [MERGE, REBASE, PARENT, DIVERGENCE]
docs:
  - titre: Documentation Git – git merge-base
    url: https://git-scm.com/docs/git-merge-base
defis:
  - affirmation: "Git fusionne deux branches en comparant seulement leurs dernières versions."
    reponse: faux
    explication: "Il les compare aussi avec leur ancêtre commun pour savoir qui a changé quoi."
    phrase: "Croire qu'une fusion ne regarde que les deux pointes : sans ancêtre, aucun moyen de savoir qui a modifié."
  - affirmation: "`git merge-base a b` affiche l'ancêtre commun de deux branches."
    reponse: vrai
    explication: "C'est le point où elles se sont séparées."
    phrase: "Dernier point commun de deux branches."
---

## Définition

L'**ancêtre commun** est le **dernier commit que deux branches partagent** : le point où elles se sont séparées. Git s'en sert pour savoir **quel côté a modifié quoi** lors d'une fusion à trois voies.

## Analogie

Le grand-parent d'un cousin : le dernier membre de la famille qu'ils ont en commun.

## En pratique

```bash
git merge-base main idee         # affiche le hash de l'ancêtre commun
git log --oneline $(git merge-base main idee)..idee   # ce qui n'est que sur idee
```

## Pièges courants

- Croire qu'une fusion ne regarde que les deux pointes : sans ancêtre, aucun moyen de savoir qui a modifié.
- Rebaser sur une autre base : l'ancêtre commun change, et avec lui les conflits possibles.

## À retenir

- Dernier point commun de deux branches.
- Base de la fusion à trois voies.
