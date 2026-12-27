---
mot: LOAD
titre: "Load test"
niveau: 2
voir_aussi: [RATE, SERVER, BUDGET]
docs:
  - titre: "k6 Docs – Load testing"
    url: https://grafana.com/docs/k6/latest/testing-guides/test-types/load-testing/
defis:
  - affirmation: "Un load test simule le trafic que l'on attend réellement."
    reponse: vrai
    explication: "Il vérifie que les objectifs sont tenus."
    phrase: "Load : trafic prévu ; stress : au-delà."
  - affirmation: "La moyenne suffit à décrire les temps de réponse."
    reponse: faux
    explication: "Elle cache les requêtes très lentes."
    phrase: "Ne regarder que la moyenne des temps de réponse."
---

## Définition

Un **load test** observe l'application **sous le trafic attendu** : temps de réponse, erreurs, ressources. Le stress test, lui, dépasse ce niveau pour trouver le point de rupture.

## Analogie

Faire asseoir sur un banc le nombre de personnes prévu, avant de se demander combien il en faut pour le casser.

## En pratique

```javascript
import http from 'k6/http';
import { sleep } from 'k6';

export const options = { vus: 50, duration: '5m' }; // trafic attendu

export default function () {
  http.get('http://localhost:3000');
  sleep(1);
}
```

## Pièges courants

- Tester depuis un poste trop faible, qui limite lui-même le trafic.
- Ne regarder que la moyenne des temps de réponse.

## À retenir

- Load : trafic prévu ; stress : au-delà.
- Regarder les percentiles et les erreurs.
