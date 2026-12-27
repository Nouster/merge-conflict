---
mot: METRICS
titre: "Métriques"
niveau: 3
voir_aussi: [SLI, TRACING]
docs:
  - titre: "MDN – Real User Monitoring"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Real_user_monitoring
defis:
  - affirmation: "Une métrique indique toujours la cause exacte d'une panne."
    reponse: faux
    explication: "Elle signale un symptôme ; il faut d'autres outils pour trouver la cause."
    phrase: "Croire qu'une métrique explique seule la cause : elle signale, les traces et les journaux expliquent."
  - affirmation: "Les étiquettes permettent de comparer les séries."
    reponse: vrai
    explication: "Filtrer par status ou par route aide à isoler un problème."
    phrase: "Les étiquettes permettent de comparer les séries."
---

## Définition

Une **métrique** est une valeur numérique mesurée dans le temps, comme un nombre de requêtes ou un temps de réponse. On les regroupe par étiquettes (status, route) pour les comparer.

## Analogie

Le tableau de bord d'une voiture : vitesse, température et carburant, lus en continu sans ouvrir le capot.

## En pratique

```text
http_requests_total{status="500"} 42
http_request_duration_seconds_bucket{le="0.3"} 9871
```

## Pièges courants

- Croire qu'une métrique explique seule la cause : elle signale, les traces et les journaux expliquent.
- Multiplier les étiquettes à l'infini : chaque combinaison crée une série à stocker.

## À retenir

- Une métrique est une valeur mesurée dans le temps.
- Les étiquettes permettent de comparer les séries.
