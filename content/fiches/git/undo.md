---
mot: "UNDO"
titre: "Annuler"
niveau: 2
voir_aussi: [SKIP, ABORT]
docs:
  - titre: "Documentation Git – Annuler"
    url: https://git-scm.com/docs/git-reset
defis:
  - affirmation: "Git a une commande `git undo`."
    reponse: faux
    explication: "Il n'y en a pas."
    phrase: "Utiliser `reset --hard` avec du travail non enregistré."
  - affirmation: "Le reflog aide à retrouver un commit."
    reponse: vrai
    explication: "Le bon outil dépend de ce qu'on défait."
    phrase: "Le bon outil dépend de ce qu'on défait."
---

## Définition

**Undo** désigne le fait de **défaire** une action, avec `restore`, `reset` ou `revert` selon le cas.

## Analogie

La gomme, en plusieurs tailles.

## En pratique

```bash
git restore app.js
git reset --soft HEAD~1
git revert HEAD
```

## Pièges courants

- Utiliser `reset --hard` avec du travail non enregistré.
- Réécrire un commit déjà partagé.

## À retenir

- Le bon outil dépend de ce qu'on défait.
- `revert` est sûr sur une branche partagée.
