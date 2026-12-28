---
mot: LATENCY
titre: "Latence"
niveau: 3
voir_aussi: ["ZIPKIN", "OVERHEAD"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "La latence mesure le délai entre requête et réponse."
    reponse: vrai
    explication: "Elle se mesure en temps, pas en volume."
    phrase: "Mesurée en temps d'attente"
  - affirmation: "La latence mesure le nombre de requêtes par seconde."
    reponse: faux
    explication: "C'est le débit."
    phrase: "Confondre latence et débit : l'une est un délai, l'autre une quantité par seconde."
---

## Définition

Délai entre l'**envoi d'une requête** et la réception de sa **réponse**.

## Analogie

Comme le temps entre l'envoi d'une lettre et la réception de la réponse.

## En pratique

```text
http_server_requests_seconds_max{uri="/users"} 1.2
```

## Pièges courants

- Confondre latence et débit : l'une est un délai, l'autre une quantité par seconde.
- Regarder la seule moyenne : elle cache les requêtes les plus lentes.

## À retenir

- Mesurée en temps d'attente
- Réduite par cache et proximité
