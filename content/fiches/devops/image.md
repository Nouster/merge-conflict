---
mot: IMAGE
titre: Image
niveau: 2
voir_aussi: [DOCKER, CONTENEUR, ARTEFACT, CACHE]
docs:
  - titre: Documentation Docker – Dockerfile reference
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "Copier tout le code avant le `pom.xml` invalide le cache des dépendances à chaque modification."
    reponse: vrai
    explication: "Les dépendances se retéléchargent."
    phrase: "Copier tout le code avant le `pom.xml` : le cache des dépendances est invalidé à chaque modification."
  - affirmation: "On reconstruit l'image pour chaque environnement."
    reponse: faux
    explication: "Une image versionnée part partout."
    phrase: "Reconstruire l'image par environnement."
---

## Définition

Une **image** est un modèle **figé** à partir duquel on démarre des conteneurs. Elle est faite de **couches** : chaque instruction du Dockerfile en ajoute une, et les couches inchangées sont réutilisées d'un build à l'autre. On la publie dans un **registre** (Docker Hub, GitHub Container Registry) avec un nom et une version.

## Analogie

Un moule à gâteau : on ne mange pas le moule, mais il permet de produire autant de gâteaux identiques que nécessaire.

## En pratique

```dockerfile
# Build en deux temps (multi-stage) : l'image finale ne contient pas Maven
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:21-jre
COPY --from=build /src/target/app.jar /app/app.jar
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

## Pièges courants

- Copier tout le code avant le `pom.xml` : le cache des dépendances est invalidé à chaque modification.
- Des images énormes avec les outils de build : utiliser le multi-stage.
- Reconstruire l'image par environnement.

## À retenir

- Modèle figé en couches.
- Publiée dans un registre, avec une version.
- Ordre des instructions = efficacité du cache.
