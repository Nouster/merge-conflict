---
mot: SCRAPE
titre: "Scrape (Prometheus)"
niveau: 3
voir_aussi: ["COUNTER", "GRAFANA"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Prometheus interroge les cibles à intervalle régulier."
    reponse: vrai
    explication: "C'est le modèle pull de la collecte."
    phrase: "Prometheus interroge, l'application expose"
  - affirmation: "Les applications poussent elles-mêmes leurs métriques vers Prometheus."
    reponse: faux
    explication: "Avec le modèle pull, Prometheus vient chercher les métriques."
    phrase: "Croire que l'application envoie ses métriques : c'est Prometheus qui vient les lire."
---

## Définition

Collecte **périodique** des métriques : Prometheus interroge une cible sur un endpoint, à intervalle régulier. Les cibles se déclarent dans `scrape_configs`.

## Analogie

Un relevé de compteur qu'on fait chaque mois.

## En pratique

```yaml
scrape_configs:
  - job_name: catalogue # nom du job
    static_configs:
      - targets: ["localhost:8080"]
```

## Pièges courants

- Croire que l'application envoie ses métriques : c'est Prometheus qui vient les lire.
- Bloquer `/actuator/prometheus` par la sécurité : la collecte échoue.

## À retenir

- Prometheus interroge, l'application expose
- L'intervalle se règle dans la configuration
