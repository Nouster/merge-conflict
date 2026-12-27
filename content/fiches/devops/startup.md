---
mot: STARTUP
titre: "Sonde de démarrage"
niveau: 3
voir_aussi: [CONFIGMAP, OPERATOR, CHART]
docs:
  - titre: "Kubernetes – Sonde de démarrage"
    url: https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/
defis:
  - affirmation: "La sonde startup protège un démarrage lent."
    reponse: vrai
    explication: "La sonde **startup** laisse à une application lente le temps de démarrer avant les autres sondes."
    phrase: "Pour démarrages lents."
  - affirmation: "La sonde startup remplace toutes les autres."
    reponse: faux
    explication: "Un seuil trop bas tue l'application avant qu'elle soit prête."
    phrase: "Elle ne remplace pas liveness : elle ne sert qu'au démarrage."
---

## Définition

La sonde **startup** laisse à une application lente le temps de démarrer avant les autres sondes.

## Analogie

Attendre que le four préchauffe.

## En pratique

```yaml
startupProbe:
  httpGet:
    path: /health
    port: 8080
  failureThreshold: 30
```

## Pièges courants

- Elle ne remplace pas liveness : elle ne sert qu'au démarrage.
- Un seuil trop bas tue l'application avant qu'elle soit prête.

## À retenir

- Pour démarrages lents.
- Puis les autres sondes.
