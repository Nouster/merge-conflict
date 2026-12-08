---
mot: MONITORING
titre: Monitoring
niveau: 3
voir_aussi: [ALERTE, OBSERVABILITE, LOG, CANARY]
docs:
  - titre: Google SRE Book – Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
  - titre: Prometheus – Overview
    url: https://prometheus.io/docs/introduction/overview/
defis:
  - affirmation: "Le monitoring mesure ce que vit l'utilisateur, pas seulement le CPU."
    reponse: vrai
    explication: "Latence, trafic, erreurs, saturation."
    phrase: "Mesurer ce que vit l'utilisateur."
  - affirmation: "Plus il y a de tableaux de bord, meilleur est le monitoring."
    reponse: faux
    explication: "Des dizaines que personne ne regarde ne servent à rien."
    phrase: "Des dizaines de tableaux de bord que personne ne regarde."
---

## Définition

Le **monitoring** surveille en continu l'état d'un système grâce à des **métriques** : utilisation CPU et mémoire, nombre de requêtes, taux d'erreurs, temps de réponse. Google recommande de suivre quatre « signaux d'or » : **latence**, **trafic**, **erreurs** et **saturation**. Prometheus collecte les métriques, Grafana les affiche.

## Analogie

Le tableau de bord d'une voiture : vitesse, niveau d'essence, température du moteur. On ne le regarde pas tout le temps, mais un voyant rouge ne passe pas inaperçu.

## En pratique

```yaml
# prometheus.yml : récupérer les métriques d'une application Spring Boot
scrape_configs:
  - job_name: api
    metrics_path: /actuator/prometheus
    scrape_interval: 15s
    static_configs:
      - targets: ["api:8080"]
```

## Pièges courants

- Surveiller seulement le CPU des serveurs, pas ce que vit l'utilisateur.
- Des dizaines de tableaux de bord que personne ne regarde.
- Découvrir une panne par les utilisateurs.

## À retenir

- Des métriques en continu.
- Latence, trafic, erreurs, saturation.
- Mesurer ce que vit l'utilisateur.
