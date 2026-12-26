---
mot: "CLOSES"
titre: "Mot-clé Closes"
niveau: 1
voir_aussi: ["ISSUE", "PULLREQUEST"]
docs:
  - titre: "Documentation GitLab – Mot-clé Closes"
    url: https://docs.gitlab.com/user/project/issues/managing_issues/
defis:
  - affirmation: "Le ticket se ferme dès l'ouverture de la PR."
    reponse: faux
    explication: "Il se ferme à la fusion."
    phrase: "Attendre la fermeture alors que la PR vise une autre branche."
  - affirmation: "`Fixes` et `Resolves` font de même."
    reponse: vrai
    explication: "`Closes #n` ferme le ticket à la fusion."
    phrase: "`Closes #n` ferme le ticket à la fusion."
---

## Définition

**`Closes #12`** dans une pull request **ferme le ticket** quand elle est fusionnée dans la branche par défaut.

## Analogie

Une case cochée automatiquement à la livraison.

## En pratique

```bash
gh pr create --body "Closes #12"
```

## Pièges courants

- Attendre la fermeture alors que la PR vise une autre branche.
- Oublier le `#` devant le numéro.

## À retenir

- `Closes #n` ferme le ticket à la fusion.
- La fusion doit viser la branche par défaut.
