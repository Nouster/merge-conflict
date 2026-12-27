---
mot: OTLP
titre: "OTLP"
niveau: 3
voir_aussi: ["JFR", "SCRAPE"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "OTLP est un protocole standard d'envoi de télémétrie."
    reponse: vrai
    explication: "OpenTelemetry l'utilise pour transporter les données."
    phrase: "OTLP transporte métriques, logs et traces"
  - affirmation: "OTLP stocke les métriques de façon définitive."
    reponse: faux
    explication: "C'est un protocole de transport, pas un stockage."
    phrase: "OTLP est une base de données"
---

## Définition

Protocole standard d'**OpenTelemetry** pour envoyer métriques, logs et traces vers un collecteur. Spring Boot le configure sous la clé `management.otlp`.

## Analogie

Un format postal commun, pour que chaque transporteur accepte le colis.

## En pratique

```properties
# envoie les traces au collecteur OTLP
management.otlp.tracing.endpoint=http://localhost:4318/v1/traces
```

## Pièges courants

- OTLP est une base de données
- OTLP remplace obligatoirement Prometheus

## À retenir

- OTLP transporte métriques, logs et traces
- Un collecteur reçoit puis redistribue
