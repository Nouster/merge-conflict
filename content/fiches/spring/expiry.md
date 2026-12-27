---
mot: EXPIRY
titre: "Expiration"
niveau: 2
voir_aussi: ["COOKIE", "TLS"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Une session expirée n'est plus acceptée par le serveur."
    reponse: vrai
    explication: "Le client doit se réauthentifier ou renouveler son accès."
    phrase: "Une durée de vie courte réduit les risques."
  - affirmation: "Une session ne peut jamais expirer."
    reponse: faux
    explication: "La durée de vie est presque toujours bornée."
    phrase: "Un jeton expiré ne se prolonge pas tout seul."
---

## Définition

Moment à partir duquel un **jeton** ou une **session** n'est plus accepté. Il faut alors se réauthentifier ou renouveler le jeton.

## Analogie

Comme un ticket de parking qui ne vaut que pour une durée donnée.

## En pratique

```properties
server.servlet.session.timeout=30m # session expirée après 30 minutes
```

## Pièges courants

- Un jeton expiré ne se prolonge pas tout seul.
- Une expiration trop longue augmente le risque en cas de vol.

## À retenir

- Une durée de vie courte réduit les risques.
- Le renouvellement passe par un jeton de rafraîchissement.
