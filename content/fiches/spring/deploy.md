---
mot: DEPLOY
titre: "Deploy (Maven)"
niveau: 3
voir_aussi: ["GOAL", "PHASES"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "La phase deploy publie l'artefact dans un dépôt distant."
    reponse: vrai
    explication: "Elle sert à partager le jar avec d'autres."
    phrase: "deploy publie, il ne lance pas l'appli"
  - affirmation: "La phase deploy démarre l'application sur le serveur."
    reponse: faux
    explication: "Elle publie l'artefact, elle ne l'exécute pas."
    phrase: "Croire que `deploy` lance l'application : il publie l'artefact dans un dépôt."
---

## Définition

Phase du cycle Maven qui **publie l'artefact** construit dans un dépôt distant, pour que d'autres projets ou serveurs le récupèrent. Elle vient après le build.

## Analogie

Poster la version finale d'un livre à l'éditeur, une fois relue.

## En pratique

```bash
# construit puis publie l'artefact dans le dépôt distant
mvn clean deploy
```

## Pièges courants

- Croire que `deploy` lance l'application : il publie l'artefact dans un dépôt.
- Oublier que les phases d'avant s'exécutent : un test en échec bloque la publication.

## À retenir

- deploy publie, il ne lance pas l'appli
- Il passe par les phases précédentes du cycle
