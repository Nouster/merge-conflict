---
mot: "DELETED"
titre: "Fichier supprimé"
niveau: 2
voir_aussi: [STAGED, UNMERGED]
docs:
  - titre: "Documentation Git – Fichier supprimé"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Un fichier supprimé et validé disparaît de tout l'historique."
    reponse: faux
    explication: "Les anciens commits le gardent."
    phrase: "Valider une suppression faite par erreur."
  - affirmation: "`git status` signale les suppressions."
    reponse: vrai
    explication: "`git restore` le fait revenir."
    phrase: "`git restore` le fait revenir."
---

## Définition

**`deleted`** signale dans `git status` un fichier suivi **qui n'est plus là**.

## Analogie

La place vide sur l'étagère, notée à l'inventaire.

## En pratique

```bash
git status
git restore notes.txt
git rm notes.txt
```

## Pièges courants

- Valider une suppression faite par erreur.
- Croire le fichier perdu pour toujours.

## À retenir

- `git restore` le fait revenir.
- `git add` ou `git rm` enregistre la suppression.
