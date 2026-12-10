---
mot: TELEMETRIE
titre: Télémétrie
niveau: 3
voir_aussi: [OBSERVABILITE, TRACE, MONITORING]
docs:
  - titre: OpenTelemetry – What is OpenTelemetry?
    url: https://opentelemetry.io/docs/what-is-opentelemetry/
defis:
  - affirmation: "La télémétrie, ce sont seulement les logs."
    reponse: faux
    explication: "Métriques, logs et traces."
    phrase: "La télémétrie regroupe métriques, logs et traces."
  - affirmation: "OpenTelemetry est un standard ouvert pour la collecter."
    reponse: vrai
    explication: "Sans dépendre d'un fournisseur."
    phrase: "OpenTelemetry est un standard ouvert pour la collecter."
---

## Définition

La **télémétrie** est la **collecte automatique** des signaux qu'émet une appli : **métriques**, **logs** et **traces**. Elle alimente le monitoring et l'observabilité.

## Analogie

Les capteurs d'une voiture de course, qui envoient tout au stand pendant la course.

## En pratique

```yaml
# collecteur OpenTelemetry : reçoit, puis envoie vers les outils
receivers:
  otlp:
    protocols:
      grpc:
exporters:
  debug:
service:
  pipelines:
    traces:
      receivers: [otlp]
      exporters: [debug]
```

## Pièges courants

- Tout collecter sans tri : la facture explose et personne ne lit.
- Lier son code à l'outil d'un seul fournisseur.

## À retenir

- La télémétrie regroupe métriques, logs et traces.
- OpenTelemetry est un standard ouvert pour la collecter.
