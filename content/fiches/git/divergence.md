---
mot: DIVERGENCE
titre: Divergence
niveau: 2
voir_aussi: [MERGE, REBASE, PUSH, FETCH]
docs:
  - titre: Pro Git – Branches distantes
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Branches-distantes
defis:
  - affirmation: "`git push` règle automatiquement une divergence."
    reponse: faux
    explication: "Il est refusé : il faut d'abord fusionner ou rebaser."
    phrase: "Forcer le push pour « faire passer » : on écrase le travail des collègues."
  - affirmation: "`git status` indique le nombre de commits de chaque côté en cas de divergence."
    reponse: vrai
    explication: "Par exemple « 2 and 3 different commits each »."
    phrase: "Commits de chaque côté."
---

## Définition

Une **divergence** apparaît quand **deux branches ont chacune des commits que l'autre n'a pas**. On la règle en **fusionnant** ou en **rebasant** avant de pousser.

## Analogie

Deux personnes qui ont réécrit chacune de leur côté le même chapitre.

## En pratique

```bash
git status          # « have diverged, and have 2 and 3 different commits each »
git pull --rebase   # remet mes commits au-dessus de ceux du serveur
git push
```

## Pièges courants

- Forcer le push pour « faire passer » : on écrase le travail des collègues.
- Faire un `pull` sans réfléchir : il crée un commit de fusion à chaque fois.

## À retenir

- Commits de chaque côté.
- Fusionner ou rebaser, jamais forcer.
