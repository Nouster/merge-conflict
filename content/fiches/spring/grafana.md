---
mot: GRAFANA
titre: "Grafana"
niveau: 3
voir_aussi: ["COUNTER", "SCRAPE"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Grafana lit les métriques depuis une source de données."
    reponse: vrai
    explication: "Par exemple Prometheus, configurée comme datasource."
    phrase: "Grafana affiche, il ne collecte pas"
  - affirmation: "Grafana collecte les métriques directement sur les applications."
    reponse: faux
    explication: "Il lit une source déjà alimentée, comme Prometheus."
    phrase: "Croire qu'il collecte les métriques : il affiche celles d'une source, comme Prometheus."
---

## Définition

Outil de **tableaux de bord** qui affiche les métriques d'une source (souvent Prometheus) sous forme de graphes. Il ne collecte pas les données lui-même.

## Analogie

Le tableau de bord d'une voiture, qui affiche ce que les capteurs mesurent.

## En pratique

```yaml
apiVersion: 1
datasources:
  - name: Prometheus # source lue par Grafana
    type: prometheus
    url: http://prometheus:9090
```

## Pièges courants

- Croire qu'il collecte les métriques : il affiche celles d'une source, comme Prometheus.
- Oublier de déclarer la source : le tableau de bord reste vide.

## À retenir

- Grafana affiche, il ne collecte pas
- Une source de données est nécessaire
