---
mot: DOCKER
titre: "Docker dans les tests"
niveau: 3
voir_aussi: [CONTAINERS, INTEGRATION, IMAGE]
docs:
  - titre: "Testcontainers – Docker"
    url: https://java.testcontainers.org/supported_docker_environment/
defis:
  - affirmation: "Fixer la version d'une image rend les tests plus reproductibles."
    reponse: vrai
    explication: "Elle ne change pas sous vos pieds."
    phrase: "Fixer la version de l'image."
  - affirmation: "Testcontainers fonctionne sans aucun moteur de conteneurs."
    reponse: faux
    explication: "Il lui en faut un."
    phrase: "Oublier que Testcontainers a besoin d'un moteur de conteneurs accessible."
---

## Définition

**Docker** lance des **conteneurs isolés à partir d'images**. En test, on s'en sert pour démarrer une vraie base ou un vrai broker, jetés après usage.

## Analogie

Des cuisines mobiles identiques : on en monte une, on cuisine, on la démonte.

## En pratique

```bash
# Une base jetable pour les tests d'intégration
docker run --rm -d --name pg-test -e POSTGRES_PASSWORD=test -p 5432:5432 postgres:16

# Arrêter : --rm supprime aussi le conteneur
docker stop pg-test
```

## Pièges courants

- Oublier que Testcontainers a besoin d'un moteur de conteneurs accessible.
- Utiliser le tag `latest` : les tests changent sans que le code bouge.

## À retenir

- Des dépendances réelles et jetables.
- Fixer la version de l'image.
