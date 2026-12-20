---
mot: READINESS
titre: Readiness
niveau: 3
voir_aussi: [HEALTH, LIVENESS, GRACEFUL]
docs:
  - titre: Spring Boot – Kubernetes Probes
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html#actuator.endpoints.kubernetes-probes
defis:
  - affirmation: "Une sonde de readiness qui échoue redémarre le pod."
    reponse: faux
    explication: "Le pod reste en vie mais ne reçoit plus de trafic."
    phrase: "Y mettre une dépendance dont l'application peut se passer : le service disparaît inutilement."
  - affirmation: "Pendant un arrêt en douceur, la readiness passe d'abord à « indisponible »."
    reponse: vrai
    explication: "Le trafic cesse avant la fermeture."
    phrase: "Échec = plus de trafic, pas de redémarrage."
---

## Définition

La **readiness** répond à « l'application peut-elle **recevoir du trafic** ? ». Si elle échoue, Kubernetes **cesse de lui envoyer des requêtes**, sans la redémarrer. Utile au démarrage, ou quand une dépendance est lente.

## Analogie

Le panneau « ouvert » d'un magasin : le personnel est là, mais la porte reste fermée tant que les rayons ne sont pas prêts.

## En pratique

```yaml
readinessProbe:
  httpGet: { path: /actuator/health/readiness, port: 8080 }
  initialDelaySeconds: 5
```

## Pièges courants

- Y mettre une dépendance dont l'application peut se passer : le service disparaît inutilement.
- Oublier le délai initial : le pod est jugé non prêt trop tôt.

## À retenir

- Échec = plus de trafic, pas de redémarrage.
- Passe d'abord à indisponible à l'arrêt.
