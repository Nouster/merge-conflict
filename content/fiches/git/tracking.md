---
mot: TRACKING
titre: Branche de suivi
niveau: 2
voir_aussi: [PUSH, FETCH, REMOTE, ORIGIN]
docs:
  - titre: Pro Git – Branches de suivi
    url: https://git-scm.com/book/fr/v2/Les-branches-avec-Git-Branches-distantes#_suivre_les_branches
defis:
  - affirmation: "Une branche locale suit automatiquement une branche distante du même nom."
    reponse: faux
    explication: "Il faut créer le lien, par `git push -u` par exemple."
    phrase: "Oublier `-u` : `git pull` répond « there is no tracking information »."
  - affirmation: "`git branch -vv` montre quelle branche distante chaque branche locale suit."
    reponse: vrai
    explication: "Avec le retard ou l'avance en commits."
    phrase: "`git push -u` le crée."
---

## Définition

Une **branche de suivi** (*tracking branch*) est le **lien entre une branche locale et sa branche distante**. Grâce à lui, `git pull` et `git push` savent où aller sans arguments.

## Analogie

Un abonnement : ta branche sait quel fil elle suit.

## En pratique

```bash
git push -u origin idee       # crée le lien
git branch -vv                # idee  1a2b3c4 [origin/idee] Ajoute...
git pull                      # sait d'où récupérer
```

## Pièges courants

- Oublier `-u` : `git pull` répond « there is no tracking information ».
- Confondre la branche de suivi (`origin/idee`) et la branche locale.

## À retenir

- Lien local et distant.
- `git push -u` le crée.
