---
mot: DOCKER
titre: "Docker"
niveau: 2
voir_aussi: ["TAGS", "PERMITALL"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un conteneur partage le noyau du système hôte."
    reponse: vrai
    explication: "C'est ce qui le rend plus léger qu'une machine virtuelle."
    phrase: "Un conteneur partage le noyau de l'hôte"
  - affirmation: "Un conteneur embarque toujours son propre noyau Linux."
    reponse: faux
    explication: "Il réutilise le noyau de la machine hôte."
    phrase: "Prendre un conteneur pour une machine virtuelle : il partage le noyau de l'hôte."
---

## Définition

Plateforme qui lance des applications dans des **conteneurs** isolés, partageant le noyau de la machine hôte. Testcontainers s'appuie dessus pour lancer des services de test.

## Analogie

Une boîte à outils scellée : chaque application a la sienne, sans gêner les autres.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY target/app.jar app.jar
# lance l'application au démarrage du conteneur
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## Pièges courants

- Prendre un conteneur pour une machine virtuelle : il partage le noyau de l'hôte.
- Y ranger des données sans volume : elles disparaissent avec le conteneur.

## À retenir

- Un conteneur partage le noyau de l'hôte
- Testcontainers lance des conteneurs éphémères pour les tests
