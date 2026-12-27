---
mot: STRESS
titre: "Test de stress"
niveau: 3
voir_aussi: [LOAD, LATENCY, SATURATION, CHAOS]
docs:
  - titre: "Grafana k6 – Stress testing"
    url: https://grafana.com/docs/k6/latest/testing-guides/test-types/stress-testing/
defis:
  - affirmation: "La récupération après le pic fait partie de ce qu'un test de stress observe."
    reponse: vrai
    explication: "Un système peut tomber puis ne jamais revenir."
    phrase: "La récupération après le pic fait partie du résultat."
  - affirmation: "Le temps de réponse moyen suffit à juger un test de stress."
    reponse: faux
    explication: "Les percentiles et les erreurs montrent la dégradation."
    phrase: "Regarder seulement le temps moyen : les percentiles et les erreurs racontent la dégradation."
---

## Définition

Un test de stress **pousse le système au-delà de sa charge habituelle** pour voir comment il se dégrade et s'il récupère. Sur un poste, charger la machine pendant la suite révèle aussi des tests sensibles au temps.

## Analogie

Remplir un ascenseur plus que d'ordinaire pour vérifier qu'il refuse proprement de partir.

## En pratique

```javascript
import http from 'k6/http';

export const options = {
  stages: [
    { duration: '2m', target: 200 }, // bien au-delà du trafic normal
    { duration: '5m', target: 200 },
    { duration: '2m', target: 0 },   // observer la récupération
  ],
};

export default function () {
  http.get('https://test.k6.io');
}
```

## Pièges courants

- Lancer un test de stress sur la production sans prévenir ni prévoir d'arrêt.
- Regarder seulement le temps moyen : les percentiles et les erreurs racontent la dégradation.

## À retenir

- Le stress cherche la limite et le comportement au-delà.
- La récupération après le pic fait partie du résultat.
- Une machine chargée fait ressortir les tests qui dépendent du temps.
