---
mot: ALERT
titre: "Alerte (Prometheus)"
niveau: 3
voir_aussi: ["GRAFANA", "COUNTER"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "La clause for retarde la notification tant que la condition persiste."
    reponse: vrai
    explication: "Elle évite les alertes sur un pic isolé."
    phrase: "La clause for évite les faux positifs"
  - affirmation: "Une alerte avec clause for se déclenche à la première mesure dépassée."
    reponse: faux
    explication: "La clause for impose que la condition dure avant notification."
    phrase: "Alerter à la première valeur haute : mieux vaut attendre que le dépassement dure."
---

## Définition

Règle Prometheus qui **évalue une condition** sur les métriques et envoie une notification quand elle reste vraie. Elle se définit dans un fichier de règles.

## Analogie

Un détecteur de fumée qui sonne seulement si la fumée persiste.

## En pratique

```yaml
groups:
  - name: latence
    rules:
      - alert: HighLatency # nom de la règle
        expr: http_latency_seconds > 1
```

## Pièges courants

- Alerter à la première valeur haute : mieux vaut attendre que le dépassement dure.
- Compter sur les alertes seules : un tableau de bord aide à comprendre la cause.

## À retenir

- La clause for évite les faux positifs
- Une alerte notifie, un dashboard visualise
