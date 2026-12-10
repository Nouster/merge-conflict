---
mot: CONTAINERS
titre: Testcontainers
niveau: 3
voir_aussi: [INTEGRATION, EMBARQUEE, JETABLE]
docs:
  - titre: Testcontainers – Documentation Java
    url: https://java.testcontainers.org/
defis:
  - affirmation: "Testcontainers demande d'installer PostgreSQL sur la machine du développeur."
    reponse: faux
    explication: "Il lance PostgreSQL dans Docker."
    phrase: "Testcontainers lance de vrais services dans Docker."
  - affirmation: "Avec Testcontainers, le test utilise le même moteur de base qu'en production."
    reponse: vrai
    explication: "Pas une imitation en mémoire."
    phrase: "Le test utilise le même moteur de base qu'en production."
---

## Définition

**Testcontainers** est une bibliothèque qui **lance de vrais services dans Docker** le temps d'un test : PostgreSQL, Kafka, Redis… Le test parle à la **même base qu'en production**, puis le conteneur est jeté.

## Analogie

Louer une vraie cuisine pour un essai, au lieu d'une dînette : on la rend après.

## En pratique

```bash
# Dans le test (Java) :
#   @Container
#   static PostgreSQLContainer<?> base = new PostgreSQLContainer<>("postgres:16");
# Docker doit tourner sur la machine ou en CI :
docker info > /dev/null && mvn verify
```

## Pièges courants

- Oublier que Docker doit être disponible, en local comme en CI.
- Démarrer un conteneur par test : on le partage plutôt pour toute la classe.

## À retenir

- Testcontainers lance de vrais services dans Docker.
- Le test utilise le même moteur de base qu'en production.
