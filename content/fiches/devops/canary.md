---
mot: CANARY
titre: Déploiement canary
niveau: 3
voir_aussi: [ROLLBACK, MONITORING, ALERTE, DEPLOIEMENT]
docs:
  - titre: Martin Fowler – Canary Release
    url: https://martinfowler.com/bliki/CanaryRelease.html
defis:
  - affirmation: "Avec un canary, on décide de passer à plus de trafic selon des métriques."
    reponse: vrai
    explication: "Pas à l'aveugle."
    phrase: "Décider sur des métriques."
  - affirmation: "Un canary minuscule suffit toujours."
    reponse: faux
    explication: "Trop petit, on ne voit rien."
    phrase: "Un canary trop petit pour voir quoi que ce soit."
---

## Définition

Un **déploiement canary** envoie d'abord la nouvelle version à une **petite part** du trafic (1 %, 5 %…), surveille les erreurs et la latence, puis élargit progressivement. Au moindre problème, on revient en arrière : seuls quelques utilisateurs ont été touchés.

## Analogie

Le canari des mineurs : il descendait le premier dans la galerie, et s'il allait mal, tout le monde remontait avant d'être en danger.

## En pratique

```yaml
# Deux déploiements derrière le même service : 1 pod sur 20 reçoit la nouvelle version (≈ 5 %)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-canary
spec:
  replicas: 1
  selector:
    matchLabels:
      app: api
      piste: canary
  template:
    metadata:
      labels:
        app: api
        piste: canary
    spec:
      containers:
        - name: api
          image: ghcr.io/equipe/api:1.5.0      # la version testée
```

## Pièges courants

- Passer à 100 % sans regarder les métriques du canary.
- Un canary trop petit pour voir quoi que ce soit.
- Des utilisateurs qui alternent entre les deux versions à chaque requête.

## À retenir

- Un peu de trafic d'abord, puis plus.
- Décider sur des métriques.
- Retour arrière immédiat si ça se dégrade.
