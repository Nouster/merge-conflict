---
mot: "DELETED"
titre: "deleted (git status)"
niveau: 1
voir_aussi: ["STATUS", "MODIFIE", "RENAMED"]
docs:
  - titre: "Documentation Git – deleted (git status)"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Supprimer un fichier l'efface de tout l'historique."
    reponse: faux
    explication: "Les anciens commits le gardent."
    phrase: "Croire qu'un fichier effacé est perdu alors qu'il est encore dans les commits."
  - affirmation: "`git rm` supprime et prépare la suppression."
    reponse: vrai
    explication: "`deleted` signale un fichier suivi disparu."
    phrase: "`deleted` signale un fichier suivi disparu."
---

## Définition

**`deleted`** est l'état affiché par `git status` quand un **fichier suivi n'existe plus** sur le disque.

## Analogie

Une chaise manquante à une table dont on tient l'inventaire.

## En pratique

```bash
git status
git restore notes.txt
git rm notes.txt
```

## Pièges courants

- Croire qu'un fichier effacé est perdu alors qu'il est encore dans les commits.
- Valider une suppression sans l'avoir voulue avec `git add -A`.

## À retenir

- `deleted` signale un fichier suivi disparu.
- `git restore` le ramène.
