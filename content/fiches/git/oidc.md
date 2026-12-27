---
mot: "OIDC"
titre: "OpenID Connect"
niveau: 3
voir_aussi: [SECRETS, ATTEST]
docs:
  - titre: "Documentation GitHub – OpenID Connect"
    url: https://docs.github.com/en/actions/concepts/security/openid-connect
defis:
  - affirmation: "OIDC stocke le mot de passe du cloud dans GitHub."
    reponse: faux
    explication: "Il n'y stocke rien."
    phrase: "Faire confiance à tout le dépôt sans restreindre la branche."
  - affirmation: "Le service vérifie les attributs du jeton."
    reponse: vrai
    explication: "Aucun secret durable."
    phrase: "Aucun secret durable."
---

## Définition

**OIDC** permet à un workflow d'obtenir un **jeton temporaire** d'un service sans secret stocké.

## Analogie

Un laissez-passer imprimé à l'entrée, valable une heure.

## En pratique

```bash
cat .github/workflows/deploy.yml
```

## Pièges courants

- Faire confiance à tout le dépôt sans restreindre la branche.
- Garder l'ancien secret après la migration.

## À retenir

- Aucun secret durable.
- `id-token: write` est requis.
