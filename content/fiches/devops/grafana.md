---
mot: GRAFANA
titre: Grafana
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Grafana
  url: https://grafana.com/docs/grafana/latest/
defis:
- affirmation: Grafana interroge des sources de données pour dessiner ses graphiques.
  reponse: vrai
  explication: Grafana visualise, la source stocke.
  phrase: Grafana visualise, la source stocke
- affirmation: Grafana collecte lui-même les métriques des serveurs.
  reponse: faux
  explication: Une source comme Prometheus s'en charge.
  phrase: 'Croire que Grafana collecte les métriques : une source comme Prometheus s''en charge.'
---

## Définition

Grafana **affiche des métriques, logs et traces dans des tableaux de bord**. Il interroge des sources existantes au lieu de stocker lui-même les mesures.

## Analogie

Le tableau de bord d'une voiture, qui montre ce que mesurent les capteurs.

## En pratique

```yaml
# provisioning d'une source de données
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    url: http://prometheus:9090   # source lue
```

## Pièges courants

- Croire que Grafana collecte les métriques : une source comme Prometheus s'en charge.
- Empiler des dizaines de graphiques : un tableau utile répond à une question.

## À retenir

- Grafana visualise, la source stocke
- Un tableau de bord doit rester lisible
