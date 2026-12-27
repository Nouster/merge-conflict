---
mot: "SET"
titre: "Verbe set"
niveau: 2
voir_aussi: [USER, EXTENSION]
docs:
  - titre: "Documentation GitHub – Verbe set"
    url: https://cli.github.com/manual/gh_secret_set
defis:
  - affirmation: "`gh secret set` affiche la valeur enregistrée."
    reponse: faux
    explication: "Elle n'est jamais réaffichée."
    phrase: "Passer un secret en argument visible dans l'historique du shell."
  - affirmation: "`git remote set-url` change une adresse."
    reponse: vrai
    explication: "`gh secret set` demande la valeur."
    phrase: "`gh secret set` demande la valeur."
---

## Définition

**`set`** sert à **définir une valeur** dans de nombreuses commandes.

## Analogie

Régler une molette sur la bonne position.

## En pratique

```bash
gh secret set TOKEN
git remote set-url origin https://github.com/ada/projet.git
```

## Pièges courants

- Passer un secret en argument visible dans l'historique du shell.
- Écraser une valeur sans vérifier l'ancienne.

## À retenir

- `gh secret set` demande la valeur.
- Elle remplace l'ancienne.
