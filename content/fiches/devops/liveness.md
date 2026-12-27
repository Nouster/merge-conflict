---
mot: LIVENESS
titre: "Sonde de vivacité"
niveau: 3
voir_aussi: [OPERATOR, APPLY, ETCD]
docs:
  - titre: "Kubernetes – Sonde de vivacité"
    url: https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/
defis:
  - affirmation: "L'échec de liveness redémarre le conteneur."
    reponse: vrai
    explication: "La sonde **liveness** vérifie que le conteneur fonctionne ; son échec le redémarre."
    phrase: "Redémarre si bloqué."
  - affirmation: "La liveness doit interroger la base de données."
    reponse: faux
    explication: "Un délai trop court tue une application lente à démarrer."
    phrase: "Elle ne doit pas dépendre d'un service externe : tout redémarrerait."
---

## Définition

La sonde **liveness** vérifie que le conteneur fonctionne ; son échec le redémarre.

## Analogie

Prendre le pouls.

## En pratique

```yaml
livenessProbe:
  httpGet:
    path: /health
    port: 8080
```

## Pièges courants

- Elle ne doit pas dépendre d'un service externe : tout redémarrerait.
- Un délai trop court tue une application lente à démarrer.

## À retenir

- Redémarre si bloqué.
- Simple et locale.
