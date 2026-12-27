---
mot: DEPENDS
titre: "depends_on"
niveau: 2
voir_aussi: [KILL, INSPECT, EXEC]
docs:
  - titre: "Docker Docs – depends_on"
    url: https://docs.docker.com/compose/how-tos/startup-order/
defis:
  - affirmation: "Avec `service_healthy`, Compose attend un service sain."
    reponse: vrai
    explication: "Avec une condition, il attend un service sain."
    phrase: "Ordre de démarrage."
  - affirmation: "`depends_on` seul attend que la base soit prête."
    reponse: faux
    explication: "L'application doit quand même savoir réessayer."
    phrase: "Sans condition, un service démarré n'est pas forcément prêt."
---

## Définition

**depends_on** fixe l'ordre de démarrage des services Compose. Avec une condition, il attend un service sain.

## Analogie

Allumer le four avant d'enfourner.

## En pratique

```yaml
services:
  api:
    depends_on:
      db:
        condition: service_healthy
```

## Pièges courants

- Sans condition, un service démarré n'est pas forcément prêt.
- L'application doit quand même savoir réessayer.

## À retenir

- Ordre de démarrage.
- La santé avec condition.
