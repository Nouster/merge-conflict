---
mot: STRESS
titre: "Test de stress"
niveau: 3
voir_aussi: [LAMBDA, STICKY, RPS]
docs:
  - titre: "grafana.com – Test de stress"
    url: https://grafana.com/docs/k6/latest/
defis:
  - affirmation: "Un test de stress cherche le point de rupture."
    reponse: vrai
    explication: "Un **test de stress** pousse le système au-delà de sa charge prévue pour voir sa limite."
    phrase: "Cherche la limite."
  - affirmation: "Un test de stress mesure la charge habituelle."
    reponse: faux
    explication: "Le lancer en production sans prévenir cause une panne."
    phrase: "Ce n'est pas un test de charge normale : on vise la rupture."
---

## Définition

Un **test de stress** pousse le système au-delà de sa charge prévue pour voir sa limite.

## Analogie

Charger un pont jusqu'à sa flèche maximale.

## En pratique

```javascript
export const options = { vus: 500, duration: "5m" };
```

## Pièges courants

- Ce n'est pas un test de charge normale : on vise la rupture.
- Le lancer en production sans prévenir cause une panne.

## À retenir

- Cherche la limite.
- Observe la reprise.
