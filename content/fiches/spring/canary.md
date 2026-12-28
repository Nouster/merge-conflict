---
mot: CANARY
titre: "Déploiement canari"
niveau: 3
voir_aussi: ["GRAFANA", "PROBES"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un déploiement canari envoie d'abord une faible part du trafic."
    reponse: vrai
    explication: "On élargit seulement si les métriques restent bonnes."
    phrase: "Peu de trafic d'abord, puis élargir"
  - affirmation: "Un déploiement canari bascule tout le trafic immédiatement."
    reponse: faux
    explication: "Il augmente la part progressivement."
    phrase: "Remplacer l'ancienne version d'un coup : le canari ne reçoit d'abord qu'une petite part du trafic."
---

## Définition

Stratégie qui envoie **une petite part du trafic** à la nouvelle version avant de la généraliser. Si les métriques restent saines, on élargit ; sinon on revient en arrière.

## Analogie

Le canari des mineurs, envoyé en premier pour détecter un danger.

## En pratique

```yaml
metadata:
  labels:
    track: canary # version de test, part réduite du trafic
```

## Pièges courants

- Remplacer l'ancienne version d'un coup : le canari ne reçoit d'abord qu'une petite part du trafic.
- Déployer sans métriques : impossible de savoir si la nouvelle version va bien.

## À retenir

- Peu de trafic d'abord, puis élargir
- Revenir en arrière si les métriques se dégradent
