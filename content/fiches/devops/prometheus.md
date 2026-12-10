---
mot: PROMETHEUS
titre: Prometheus
niveau: 3
voir_aussi: [SCRAPE, EXPORTER, GRAFANA]
docs:
  - titre: Prometheus – Overview
    url: https://prometheus.io/docs/introduction/overview/
defis:
  - affirmation: "Prometheus attend que les applis lui envoient leurs métriques."
    reponse: faux
    explication: "Il vient les chercher."
    phrase: "Prometheus vient chercher les métriques ; on ne les lui envoie pas."
  - affirmation: "Ses requêtes s'écrivent en PromQL."
    reponse: vrai
    explication: "Par exemple `rate(http_requests_total[5m])`."
    phrase: "Ses requêtes s'écrivent en PromQL."
---

## Définition

**Prometheus** est un outil de **métriques** : il vient **lire** à intervalle régulier les métriques exposées par les applis, les stocke dans le temps et déclenche des alertes. Ses requêtes s'écrivent en PromQL.

## Analogie

Un relevé de compteurs : un agent passe chez chacun et note les chiffres.

## En pratique

```yaml
# prometheus.yml
scrape_configs:
  - job_name: boutique
    scrape_interval: 15s
    static_configs:
      - targets: ["boutique:8080"]
```

## Pièges courants

- Créer une métrique par utilisateur : la base explose.
- S'en servir pour stocker des logs.

## À retenir

- Prometheus vient chercher les métriques ; on ne les lui envoie pas.
- Ses requêtes s'écrivent en PromQL.
