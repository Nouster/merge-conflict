---
mot: PROTECTION
titre: Protection de branche
niveau: 2
voir_aussi: [CHECKS, REVIEWER, MERGE, FORK]
docs:
  - titre: GitHub – Branches protégées
    url: https://docs.github.com/fr/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
defis:
  - affirmation: "Une branche protégée est en lecture seule pour tout le monde."
    reponse: faux
    explication: "On y fusionne, mais seulement via une PR qui respecte les règles."
    phrase: "Autoriser les administrateurs à la contourner : la règle ne vaut plus pour ceux qui font les erreurs les plus graves."
  - affirmation: "On peut exiger des revues et des vérifications au vert."
    reponse: vrai
    explication: "Tant que les règles ne sont pas satisfaites, la fusion est bloquée."
    phrase: "S'applique à `main` d'abord."
---

## Définition

La **protection de branche** impose des **règles** avant d'écrire sur une branche comme `main` : **pas de push direct**, revue obligatoire, vérifications au vert. Elle protège la version stable.

## Analogie

Un coffre à code : on n'y entre pas sans passer par la procédure.

## En pratique

```bash
git push origin main
# remote: error: GH006: Protected branch update failed for refs/heads/main.
git push origin idee && gh pr create    # la bonne façon : une PR
```

## Pièges courants

- Autoriser les administrateurs à la contourner : la règle ne vaut plus pour ceux qui font les erreurs les plus graves.
- L'oublier sur `main` : n'importe qui peut pousser et casser la production.

## À retenir

- Pas de push direct, revue et checks.
- S'applique à `main` d'abord.
