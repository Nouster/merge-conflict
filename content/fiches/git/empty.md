---
mot: "EMPTY"
titre: "Commit vide"
niveau: 3
voir_aussi: [DROP, EXEC]
docs:
  - titre: "Documentation Git – Commit vide"
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "Git accepte un commit vide sans option."
    reponse: faux
    explication: "Il faut `--allow-empty`."
    phrase: "En abuser pour relancer la CI."
  - affirmation: "Un rebase peut les écarter."
    reponse: vrai
    explication: "Il faut le demander."
    phrase: "Il faut le demander."
---

## Définition

Un commit **empty** **ne change aucun fichier**.

## Analogie

Une page blanche datée et signée.

## En pratique

```bash
git commit --allow-empty -m "relance CI"
```

## Pièges courants

- En abuser pour relancer la CI.
- Laisser des commits vides après un rebase.

## À retenir

- Il faut le demander.
- Il apparaît dans l'historique.
