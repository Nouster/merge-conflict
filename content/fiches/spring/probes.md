---
mot: PROBES
titre: "Sondes Kubernetes"
niveau: 3
voir_aussi: ["YML", "SELECTOR"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Une sonde readiness en échec retire le pod du trafic."
    reponse: vrai
    explication: "Kubernetes n'envoie plus de requêtes à ce pod."
    phrase: "Un échec liveness mène à un redémarrage"
  - affirmation: "Une sonde liveness en échec met le pod en pause sans le redémarrer."
    reponse: faux
    explication: "Un échec liveness conduit à un redémarrage."
    phrase: "Tester la base dans la sonde liveness : une panne de base redémarre l'application pour rien."
---

## Définition

Points de contrôle exposés par Actuator : **liveness** (l'appli est-elle vivante ?) et **readiness** (accepte-t-elle du trafic ?). Kubernetes s'en sert pour redémarrer ou router.

## Analogie

Le contrôle de routine d'un médecin : pouls, puis aptitude à reprendre le travail.

## En pratique

```properties
# active les sondes liveness et readiness
management.endpoint.health.probes.enabled=true
```

## Pièges courants

- Tester la base dans la sonde liveness : une panne de base redémarre l'application pour rien.
- Confondre les deux : readiness coupe le trafic, liveness redémarre.

## À retenir

- Un échec liveness mène à un redémarrage
- Un échec readiness retire le pod du trafic
