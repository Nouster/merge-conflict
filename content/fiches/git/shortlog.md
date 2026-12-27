---
mot: "SHORTLOG"
titre: "git shortlog"
niveau: 2
voir_aussi: [STAT, FORMAT]
docs:
  - titre: "Documentation Git – git shortlog"
    url: https://git-scm.com/docs/git-shortlog
defis:
  - affirmation: "`git shortlog` modifie l'historique pour le raccourcir."
    reponse: faux
    explication: "Il ne fait que l'afficher."
    phrase: "Juger la valeur d'un travail au nombre de commits."
  - affirmation: "`git shortlog -sn` classe les auteurs."
    reponse: vrai
    explication: "`-sn` compte et classe."
    phrase: "`-sn` compte et classe."
---

## Définition

**`git shortlog`** **résume l'historique par auteur**, avec la liste ou le nombre de ses commits.

## Analogie

Le palmarès d'un tournoi, joueur par joueur.

## En pratique

```bash
git shortlog -sn
git shortlog v1.0..v2.0
```

## Pièges courants

- Juger la valeur d'un travail au nombre de commits.
- Oublier qu'un auteur peut avoir deux adresses.

## À retenir

- `-sn` compte et classe.
- Un intervalle limite le résumé.
