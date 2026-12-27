---
mot: BURST
titre: "Rafale de requêtes"
niveau: 3
voir_aussi: [THROTTLE, THROUGHPUT]
docs:
  - titre: "MDN – Glossaire : Rate limit"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Rate_limit
defis:
  - affirmation: "Un burst est un débit illimité dans le temps."
    reponse: faux
    explication: "La réserve est limitée ; ensuite le débit moyen s'applique."
    phrase: "Croire que le burst est illimité : une fois la réserve vidée, le débit moyen s'applique."
  - affirmation: "Au-delà, la requête reçoit un `429`."
    reponse: vrai
    explication: "Le serveur refuse la requête quand la réserve est épuisée."
    phrase: "Au-delà, la requête reçoit un `429`."
---

## Définition

Un **burst** est une rafale de requêtes admise au-delà du débit moyen, dans la limite d'une réserve. Un algorithme à seau (token bucket) accepte la rafale tant que la réserve n'est pas épuisée.

## Analogie

Un guichet qui laisse passer une file d'un coup si la journée a été calme, puis reprend un rythme normal.

## En pratique

```text
# nginx : 10 requêtes par seconde en moyenne, réserve de 20
limit_req zone=api rate=10r/s burst=20 nodelay;
```

## Pièges courants

- Croire que le burst est illimité : une fois la réserve vidée, le débit moyen s'applique.
- Confondre burst et débit moyen : le burst est la marge ponctuelle.

## À retenir

- Un burst absorbe une rafale dans la limite d'une réserve.
- Au-delà, la requête reçoit un `429`.
