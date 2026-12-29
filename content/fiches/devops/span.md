---
mot: SPAN
titre: SPAN
niveau: 1
voir_aussi: []
docs:
- titre: opentelemetry.io
  url: https://opentelemetry.io/docs/concepts/signals/traces/
defis:
- affirmation: Une étape chronométrée.
  reponse: vrai
  explication: Un span mesure une opération d'une requête, avec son début et sa durée.
  phrase: Une étape chronométrée.
- affirmation: 'Bonne idée : ne pas transmettre le contexte.'
  reponse: faux
  explication: La trace est coupée entre deux services.
  phrase: 'Ne pas transmettre le contexte : la trace est coupée entre deux services.'
---

## Définition

Un **span** mesure une opération d'une requête, avec son début et sa durée. Plusieurs spans forment une trace.

## Analogie

Une étape d'un suivi de colis.

## En pratique

```text
trace
  span GET /commandes (120 ms)
    span SELECT (80 ms)
```

## Pièges courants

- Ne pas transmettre le contexte : la trace est coupée entre deux services.
- Créer un span par ligne de code : la trace devient illisible.

## À retenir

- Une étape chronométrée.
- Plusieurs forment une trace.
