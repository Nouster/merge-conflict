---
mot: OBSERVABILITE
titre: Observabilité
niveau: 3
voir_aussi: [LOG, MONITORING, ALERTE]
docs:
  - titre: OpenTelemetry – Documentation
    url: https://opentelemetry.io/docs/
defis:
  - affirmation: "Un identifiant de trace commun relie logs, métriques et traces."
    reponse: vrai
    explication: "Sans lui, impossible de suivre une requête."
    phrase: "Un identifiant de trace commun pour tout relier."
  - affirmation: "Collecter toutes les données sans limite est la bonne pratique."
    reponse: faux
    explication: "Les coûts explosent."
    phrase: "Collecter tout sans limite : coûts qui explosent."
---

## Définition

L'**observabilité** est la capacité à **comprendre ce qui se passe** dans un système à partir de ce qu'il émet, y compris pour des problèmes qu'on n'avait pas prévus. Elle repose sur trois types de données : les **logs** (événements), les **métriques** (chiffres dans le temps) et les **traces** (le parcours d'une requête à travers les services). OpenTelemetry est le standard pour les collecter.

## Analogie

Un médecin qui dispose d'une prise de sang, d'une radio et d'un électrocardiogramme : avec ces trois regards, il peut diagnostiquer une maladie qu'il n'avait pas soupçonnée.

## En pratique

```bash
# Démarrer une application Java avec l'agent OpenTelemetry (traces, métriques, logs)
java -javaagent:opentelemetry-javaagent.jar \
     -Dotel.service.name=api \
     -Dotel.exporter.otlp.endpoint=http://collecteur:4317 \
     -jar app.jar
```

## Pièges courants

- Avoir des logs, des métriques et des traces sans lien entre eux (pas d'identifiant de requête commun).
- Ne mesurer que ce qu'on sait déjà pouvoir casser.
- Collecter tout sans limite : coûts qui explosent.

## À retenir

- Logs, métriques, traces.
- Comprendre aussi l'imprévu.
- Un identifiant de trace commun pour tout relier.
