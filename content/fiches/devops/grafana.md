---
mot: GRAFANA
titre: Grafana
niveau: 3
voir_aussi: [DASHBOARD, PROMETHEUS, MONITORING]
docs:
  - titre: Grafana – Documentation
    url: https://grafana.com/docs/grafana/latest/
defis:
  - affirmation: "Grafana stocke lui-même les métriques."
    reponse: faux
    explication: "Il les lit dans d'autres sources."
    phrase: "Grafana lit les métriques dans d'autres sources."
  - affirmation: "Un même tableau peut mêler plusieurs sources."
    reponse: vrai
    explication: "Prometheus, logs, base SQL."
    phrase: "Un même tableau peut mêler plusieurs sources."
---

## Définition

**Grafana** dessine des **tableaux de bord** à partir de sources de données : Prometheus, bases SQL, logs, traces. Il sert aussi à définir des alertes.

## Analogie

Un écran de contrôle : il affiche ce que les capteurs mesurent, sans rien mesurer lui-même.

## En pratique

```json
{
  "title": "Boutique",
  "panels": [
    { "type": "timeseries", "title": "Requêtes par seconde",
      "targets": [{ "expr": "sum(rate(http_server_requests_seconds_count[5m]))" }] }
  ]
}
```

## Pièges courants

- Créer des tableaux que personne ne regarde.
- Modifier les tableaux à la main sans les sauvegarder dans Git.

## À retenir

- Grafana lit les métriques dans d'autres sources.
- Un même tableau peut mêler plusieurs sources.
