---
mot: PERCENTILE
titre: Percentile (p95, p99)
niveau: 3
voir_aussi: [SLI, SLO, TRAFIC]
docs:
  - titre: Prometheus – Histograms and summaries
    url: https://prometheus.io/docs/practices/histograms/
defis:
  - affirmation: "La latence moyenne suffit pour juger un service."
    reponse: faux
    explication: "Elle cache les requêtes les plus lentes."
    phrase: "La moyenne cache les requêtes les plus lentes."
  - affirmation: "Un p99 de 800 ms : 99 % des requêtes vont plus vite."
    reponse: vrai
    explication: "1 % sont plus lentes."
    phrase: "Un p99 de 800 ms : 99 % des requêtes vont plus vite."
---

## Définition

Un **percentile** dit en dessous de quelle valeur se trouve une part des mesures : le **p99** de la latence est la durée sous laquelle passent **99 %** des requêtes. Il montre ce que vivent les plus mal servis.

## Analogie

Le temps du 99e coureur sur 100 : il en dit plus sur la course que le temps moyen.

## En pratique

```bash
# p99 de la latence sur 5 minutes (PromQL)
echo 'histogram_quantile(0.99, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))'
```

## Pièges courants

- Faire la moyenne de plusieurs p99 : le résultat ne veut rien dire.
- Regarder seulement la moyenne.

## À retenir

- La moyenne cache les requêtes les plus lentes.
- Un p99 de 800 ms : 99 % des requêtes vont plus vite.
