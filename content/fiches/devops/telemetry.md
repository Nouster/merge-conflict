---
mot: TELEMETRY
titre: "Télémétrie"
niveau: 3
voir_aussi: [MONITORING, SLI, QUERY]
docs:
  - titre: "opentelemetry.io – Télémétrie"
    url: https://opentelemetry.io/docs/concepts/signals/
defis:
  - affirmation: "La télémétrie regroupe métriques, logs et traces."
    reponse: vrai
    explication: "La **télémétrie** regroupe métriques, logs et traces émis par une application."
    phrase: "Métriques, logs, traces."
  - affirmation: "Collecter plus de données suffit à comprendre."
    reponse: faux
    explication: "Des données personnelles dans les logs posent un problème."
    phrase: "Collecter beaucoup n'est pas comprendre : il faut des questions."
---

## Définition

La **télémétrie** regroupe métriques, logs et traces émis par une application.

## Analogie

Le tableau de bord d'une voiture.

## En pratique

```yaml
receivers:
  otlp:
    protocols:
      grpc: {}
```

## Pièges courants

- Collecter beaucoup n'est pas comprendre : il faut des questions.
- Des données personnelles dans les logs posent un problème.

## À retenir

- Métriques, logs, traces.
- Format commun.
