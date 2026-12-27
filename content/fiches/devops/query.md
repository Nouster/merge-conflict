---
mot: QUERY
titre: "Requête"
niveau: 3
voir_aussi: [TELEMETRY, SCRAPE, AGENT]
docs:
  - titre: "Prometheus – Requête"
    url: https://prometheus.io/docs/prometheus/latest/querying/basics/
defis:
  - affirmation: "Le coût d'une requête dépend du volume de données."
    reponse: vrai
    explication: "Une **query** demande des données : SQL à une base, PromQL à Prometheus."
    phrase: "Interroge les données."
  - affirmation: "Une requête rapide en test l'est forcément en prod."
    reponse: faux
    explication: "Sans limite, elle peut tout charger."
    phrase: "Une requête rapide sur peu de données peut ramper en production."
---

## Définition

Une **query** demande des données : SQL à une base, PromQL à Prometheus.

## Analogie

La question au guichet d'information.

## En pratique

```text
sum by (status) (rate(http_requests_total[5m]))
```

## Pièges courants

- Une requête rapide sur peu de données peut ramper en production.
- Sans limite, elle peut tout charger.

## À retenir

- Interroge les données.
- Mesurer son coût.
