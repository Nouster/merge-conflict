---
mot: EXPIRE
titre: "Expiration"
niveau: 3
voir_aussi: [TRIVY, ENVIRONMENT, REUSABLE]
docs:
  - titre: "MDN – Expiration"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Digital_certificate
defis:
  - affirmation: "On surveille la date d'expiration d'un certificat."
    reponse: vrai
    explication: "Une ressource qui **expire** cesse d'être valable après une date : certificat, jeton, cache."
    phrase: "Validité limitée."
  - affirmation: "Un certificat reste valable indéfiniment."
    reponse: faux
    explication: "Un cache trop long sert du périmé."
    phrase: "Renouveler à la main n'est pas fiable : automatiser et alerter."
---

## Définition

Une ressource qui **expire** cesse d'être valable après une date : certificat, jeton, cache.

## Analogie

La date de péremption.

## En pratique

```bash
openssl x509 -in tls.crt -noout -checkend 604800   # expire sous 7 jours ?
```

## Pièges courants

- Renouveler à la main n'est pas fiable : automatiser et alerter.
- Un cache trop long sert du périmé.

## À retenir

- Validité limitée.
- Surveiller la date.
