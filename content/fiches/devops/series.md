---
mot: SERIES
titre: "Série temporelle"
niveau: 3
voir_aussi: [MONITORING, TELEMETRY, QUERY]
docs:
  - titre: "Prometheus – Série temporelle"
    url: https://prometheus.io/docs/concepts/data_model/
defis:
  - affirmation: "Chaque combinaison de labels crée une série."
    reponse: vrai
    explication: "Une **série** est la suite de valeurs datées d'une métrique pour un jeu de labels."
    phrase: "Valeurs datées."
  - affirmation: "Mettre un identifiant d'utilisateur en label est sans effet."
    reponse: faux
    explication: "Trop de séries saturent la mémoire."
    phrase: "Chaque valeur de label crée une série : pas d'identifiant d'utilisateur."
---

## Définition

Une **série** est la suite de valeurs datées d'une métrique pour un jeu de labels.

## Analogie

Une courbe par capteur.

## En pratique

```text
http_requests_total{method="GET",status="200"} 1027
```

## Pièges courants

- Chaque valeur de label crée une série : pas d'identifiant d'utilisateur.
- Trop de séries saturent la mémoire.

## À retenir

- Valeurs datées.
- Cardinalité à surveiller.
