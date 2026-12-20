---
mot: LIVENESS
titre: Liveness
niveau: 3
voir_aussi: [HEALTH, READINESS, SHUTDOWN]
docs:
  - titre: Spring Boot – Kubernetes Probes
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.kubernetes-probes
defis:
  - affirmation: "Une sonde de liveness qui échoue retire le pod du trafic sans le redémarrer."
    reponse: faux
    explication: "Elle provoque son redémarrage ; c'est la readiness qui retire du trafic."
    phrase: "Y mettre la base de données : une panne tiers redémarre l'application en boucle."
  - affirmation: "La liveness ne devrait pas dépendre de la base de données."
    reponse: vrai
    explication: "Une panne externe ne justifie pas de redémarrer l'application."
    phrase: "Échec = redémarrage."
---

## Définition

La **liveness** répond à « l'application est-elle vivante ? ». Si la sonde échoue, **Kubernetes redémarre le conteneur**. Elle teste l'application elle-même, pas ses dépendances externes.

## Analogie

Prendre le pouls : s'il n'y en a plus, on intervient ; la fièvre du voisin n'y change rien.

## En pratique

```yaml
livenessProbe:
  httpGet: { path: /actuator/health/liveness, port: 8080 }
  periodSeconds: 10
```

## Pièges courants

- Y mettre la base de données : une panne tiers redémarre l'application en boucle.
- La confondre avec la readiness.

## À retenir

- Échec = redémarrage.
- Elle ne regarde que l'application.
