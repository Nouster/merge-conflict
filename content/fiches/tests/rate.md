---
mot: RATE
titre: "Rate (taux)"
niveau: 2
voir_aussi: [PERCENT, COUNTER, LOAD, UNSTABLE]
docs:
  - titre: "k6 Docs – Metrics"
    url: https://grafana.com/docs/k6/latest/using-k6/metrics/
defis:
  - affirmation: "Dans k6, dépasser un seuil posé sur un taux fait échouer le tir."
    reponse: vrai
    explication: "Les thresholds servent de critère de réussite."
    phrase: "Un seuil sur un taux peut faire échouer un tir de charge."
  - affirmation: "Cinq échecs indiquent toujours la même fiabilité, quel que soit le total."
    reponse: faux
    explication: "Cinq sur dix et cinq sur mille n'ont rien à voir."
    phrase: "Comparer des nombres d'échecs sans regarder le nombre total d'essais."
---

## Définition

Un **rate** est **une proportion** : le nombre de cas qui remplissent une condition rapporté au total. Dans k6, la métrique `Rate` suit par exemple la part des requêtes en échec.

## Analogie

Les notes d'un archer : ce n'est pas le nombre de flèches dans la cible qui compte, mais la part des tirs réussis.

## En pratique

```javascript
import http from 'k6/http';
import { Rate } from 'k6/metrics';

const erreurs = new Rate('erreurs'); // proportion de valeurs vraies
export const options = { thresholds: { erreurs: ['rate<0.01'] } };

export default function () {
  const reponse = http.get('http://localhost:3000');
  erreurs.add(reponse.status !== 200);
}
```

## Pièges courants

- Comparer des nombres d'échecs sans regarder le nombre total d'essais.
- Confondre un taux avec un débit, qui se mesure par unité de temps.

## À retenir

- Un taux rapporte des cas à un total.
- Un seuil sur un taux peut faire échouer un tir de charge.
