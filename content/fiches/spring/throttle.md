---
mot: THROTTLE
titre: "Throttling (limitation de débit)"
niveau: 2
voir_aussi: ["TIMEOUT", "FAILSAFE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le statut 429 signale qu'un client a dépassé son quota."
    reponse: vrai
    explication: "Too Many Requests est sa signification standard."
    phrase: "429 signale un client qui dépasse son quota."
  - affirmation: "Le statut 500 est utilisé pour un quota dépassé."
    reponse: faux
    explication: "500 signale une erreur interne, pas une limite de débit."
    phrase: "Un throttling ne bloque pas le serveur : il refuse seulement le surplus."
---

## Définition

Mécanisme qui **limite** le nombre de requêtes acceptées d'un client sur une période, puis refuse le surplus.

## Analogie

Comme un portier qui ne laisse entrer qu'un nombre fixe de personnes par heure.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30 # réessayer dans 30 secondes
```

## Pièges courants

- Un throttling ne bloque pas le serveur : il refuse seulement le surplus.
- Le code 503 ne sert pas à signaler un quota dépassé.

## À retenir

- 429 signale un client qui dépasse son quota.
- Limiter protège le serveur contre les abus.
