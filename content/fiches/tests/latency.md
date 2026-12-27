---
mot: LATENCY
titre: "Latence"
niveau: 3
voir_aussi: [TIMEOUT, LOAD, STRESS, PERCENT]
docs:
  - titre: "Grafana k6 – Metrics"
    url: https://grafana.com/docs/k6/latest/using-k6/metrics/
defis:
  - affirmation: "Une moyenne peut masquer des requêtes très lentes."
    reponse: vrai
    explication: "Les percentiles les font apparaître."
    phrase: "Ne regarder que la moyenne, qui cache les requêtes les plus lentes."
  - affirmation: "Un réseau local suffit à tester les lenteurs réelles."
    reponse: faux
    explication: "Il est presque instantané."
    phrase: "Tester uniquement avec un réseau local quasi instantané."
---

## Définition

La latence est **le temps d'attente entre une demande et sa réponse**. On la mesure en percentiles, et on l'injecte en test pour vérifier les timeouts.

## Analogie

Le délai entre la commande au comptoir et le café servi, qui s'allonge quand la file grossit.

## En pratique

```javascript
import http from 'k6/http';

export const options = {
  thresholds: {
    // 95 % des requêtes sous 500 ms
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  http.get('http://localhost:8080/health');
}
```

## Pièges courants

- Ne regarder que la moyenne, qui cache les requêtes les plus lentes.
- Tester uniquement avec un réseau local quasi instantané.

## À retenir

- La latence se lit en percentiles.
- Injecter un délai révèle les timeouts manquants.
