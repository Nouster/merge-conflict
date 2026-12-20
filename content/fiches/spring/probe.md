---
mot: PROBE
titre: Sonde
niveau: 3
voir_aussi: [LIVENESS, READINESS, HEALTH]
docs:
  - titre: Kubernetes – Configure Liveness, Readiness and Startup Probes
    url: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/
defis:
  - affirmation: "Une sonde de type `startup` arrête le conteneur dès qu'elle échoue une fois."
    reponse: faux
    explication: "Elle laisse le temps à une application lente de démarrer."
    phrase: "Une sonde trop stricte : l'application est redémarrée alors qu'elle est seulement lente."
  - affirmation: "Une sonde interroge périodiquement un point d'accès de l'application."
    reponse: vrai
    explication: "Par exemple `/actuator/health`."
    phrase: "Trois sortes : liveness, readiness, startup."
---

## Définition

Une **sonde** (probe) est un **test régulier que Kubernetes fait sur l'application** : `liveness` (vit-elle ?), `readiness` (peut-elle servir ?) et `startup` (a-t-elle fini de démarrer ?).

## Analogie

Un infirmier qui vient prendre le pouls, la température et l'état de réveil à intervalles réguliers.

## En pratique

```yaml
startupProbe:
  httpGet: { path: /actuator/health, port: 8080 }
  failureThreshold: 30
  periodSeconds: 2
```

## Pièges courants

- Une sonde trop stricte : l'application est redémarrée alors qu'elle est seulement lente.
- Tester une dépendance externe dans la liveness : une panne tierce redémarre tout.

## À retenir

- Trois sortes : liveness, readiness, startup.
- Réglées avec des seuils et délais.
