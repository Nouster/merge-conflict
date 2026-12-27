---
mot: "EXPIRY"
titre: "Expiration"
niveau: 2
voir_aussi: [PAT, ROTATE]
docs:
  - titre: "Documentation GitHub – Expiration"
    url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/token-expiration-and-revocation
defis:
  - affirmation: "Un jeton expiré continue de marcher en lecture."
    reponse: faux
    explication: "Il est refusé."
    phrase: "Choisir « jamais » par confort."
  - affirmation: "On le remplace avant l'échéance."
    reponse: vrai
    explication: "Un jeton expiré est refusé."
    phrase: "Un jeton expiré est refusé."
---

## Définition

L'**expiration** est la date après laquelle un jeton ou un objet **n'est plus valable**.

## Analogie

La date limite sur un yaourt.

## En pratique

```bash
gh auth status
```

## Pièges courants

- Choisir « jamais » par confort.
- Découvrir l'expiration quand la CI tombe.

## À retenir

- Un jeton expiré est refusé.
- Une durée courte limite les risques.
