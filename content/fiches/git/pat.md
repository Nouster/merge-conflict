---
mot: "PAT"
titre: "Jeton d'accès personnel"
niveau: 2
voir_aussi: [SCOPE, EXPIRY]
docs:
  - titre: "Documentation GitHub – Jeton d'accès personnel"
    url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
defis:
  - affirmation: "Un PAT peut se publier sans risque."
    reponse: faux
    explication: "Il donne accès à ton compte."
    phrase: "Écrire le jeton dans le code."
  - affirmation: "GitHub recommande les jetons à portée fine."
    reponse: vrai
    explication: "Il se limite à des droits choisis."
    phrase: "Il se limite à des droits choisis."
---

## Définition

Un **PAT** est un **jeton personnel** qui remplace le mot de passe pour les outils.

## Analogie

Une clé provisoire, aux portes choisies.

## En pratique

```bash
git config --global credential.helper cache
```

## Pièges courants

- Écrire le jeton dans le code.
- Créer un jeton sans date d'expiration.

## À retenir

- Il se limite à des droits choisis.
- Il se révoque à tout moment.
