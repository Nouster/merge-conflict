---
mot: PROBE
titre: Sondes (probes)
niveau: 3
voir_aussi: [POD, KUBERNETES, RESILIENCE]
docs:
  - titre: Documentation Kubernetes – Liveness, Readiness and Startup Probes
    url: https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/
defis:
  - affirmation: "Une liveness probe doit vérifier la base de données."
    reponse: faux
    explication: "Si la base tombe, tous les pods redémarrent en boucle."
    phrase: "Une liveness qui vérifie la base de données : la base tombe, tous les pods redémarrent en boucle."
  - affirmation: "La readiness empêche d'envoyer du trafic à un pod pas encore prêt."
    reponse: vrai
    explication: "La liveness, elle, redémarre ce qui est figé."
    phrase: "Readiness : pas de trafic avant d'être prêt."
---

## Définition

Une **probe** (sonde) permet à Kubernetes de **vérifier l'état** d'un conteneur à intervalles réguliers. La **liveness** redémarre un conteneur figé ; la **readiness** le retire du trafic tant qu'il n'est pas prêt, sans le redémarrer.

## Analogie

L'infirmière qui passe toutes les heures : si le patient ne répond plus, on appelle le médecin ; s'il dort, on ne lui envoie pas de visiteurs.

## En pratique

```yaml
livenessProbe:
  httpGet:
    path: /health
    port: 8080
  periodSeconds: 10      # vérifié toutes les 10 s
readinessProbe:
  httpGet:
    path: /ready
    port: 8080
```

## Pièges courants

- Une liveness qui vérifie la base de données : la base tombe, tous les pods redémarrent en boucle.
- Pas de délai au démarrage : une appli Java lente est tuée avant d'avoir fini de démarrer (startupProbe).

## À retenir

- Liveness : redémarrer ce qui est figé.
- Readiness : pas de trafic avant d'être prêt.
- Vérifier l'appli elle-même, pas ses dépendances.
