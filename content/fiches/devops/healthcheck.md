---
mot: HEALTHCHECK
titre: Healthcheck
niveau: 2
voir_aussi: [PROBE, CONTENEUR, COMPOSE]
docs:
  - titre: "Docker Docs – Dockerfile reference : HEALTHCHECK"
    url: https://docs.docker.com/reference/dockerfile/#healthcheck
defis:
  - affirmation: "Un conteneur « running » répond forcément aux requêtes."
    reponse: faux
    explication: "Le processus peut tourner mais être bloqué."
    phrase: "Un conteneur qui tourne n'est pas forcément un conteneur qui répond."
  - affirmation: "Compose peut attendre qu'un service soit « healthy » avant d'en lancer un autre."
    reponse: vrai
    explication: "`condition: service_healthy`."
    phrase: "Compose peut attendre qu'un service soit « healthy » avant d'en lancer un autre."
---

## Définition

Un **healthcheck** est une commande lancée **régulièrement** pour savoir si l'appli **répond vraiment**. Le conteneur passe alors à l'état `healthy` ou `unhealthy`.

## Analogie

Prendre le pouls : le cœur bat, mais est-ce que tout va bien ?

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY boutique.jar /app.jar
HEALTHCHECK --interval=10s --timeout=3s CMD curl -f http://localhost:8080/health || exit 1
CMD ["java", "-jar", "/app.jar"]
```

## Pièges courants

- Tester une page lourde : le contrôle lui-même charge l'appli.
- Utiliser `curl` dans une image qui ne le contient pas.

## À retenir

- Un conteneur qui tourne n'est pas forcément un conteneur qui répond.
- Compose peut attendre qu'un service soit « healthy » avant d'en lancer un autre.
