---
mot: "SECRETS"
titre: "Secrets"
niveau: 3
voir_aussi: [OIDC, ATTEST]
docs:
  - titre: "Documentation GitHub – Secrets"
    url: https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
defis:
  - affirmation: "`gh secret list` affiche les valeurs."
    reponse: faux
    explication: "Seuls les noms apparaissent."
    phrase: "Afficher un secret dans les logs après l'avoir transformé."
  - affirmation: "Un secret peut être limité à un environnement."
    reponse: vrai
    explication: "Leur valeur n'est jamais réaffichée."
    phrase: "Leur valeur n'est jamais réaffichée."
---

## Définition

Les **secrets** sont des valeurs **chiffrées** mises à la disposition des workflows.

## Analogie

Un coffre que seuls certains employés ouvrent.

## En pratique

```bash
gh secret set DEPLOY_TOKEN
gh secret list
```

## Pièges courants

- Afficher un secret dans les logs après l'avoir transformé.
- Donner les secrets à du code venu d'un fork.

## À retenir

- Leur valeur n'est jamais réaffichée.
- Ils sont masqués dans les journaux.
