---
mot: BUILDPACK
titre: Buildpack
niveau: 3
voir_aussi: [LAYER, JIB, DOCKERFILE]
docs:
  - titre: Spring Boot – Packaging OCI Images
    url: https://docs.spring.io/spring-boot/maven-plugin/build-image.html
defis:
  - affirmation: "Un buildpack exige d'écrire un Dockerfile."
    reponse: faux
    explication: "Il construit l'image sans Dockerfile."
    phrase: "Oublier qu'il faut un démon Docker en marche pour l'exécuter."
  - affirmation: "`./mvnw spring-boot:build-image` fabrique une image grâce à des buildpacks."
    reponse: vrai
    explication: "Paketo est derrière cette commande."
    phrase: "Image sans Dockerfile."
---

## Définition

Un **buildpack** **fabrique une image de conteneur sans Dockerfile** : il détecte le projet, choisit le JRE et range l'application en couches. `spring-boot:build-image` s'appuie sur Paketo.

## Analogie

Une imprimante 3D : on fournit le modèle, elle choisit les réglages.

## En pratique

```bash
./mvnw spring-boot:build-image -Dspring-boot.build-image.imageName=boutique:1.0
```

## Pièges courants

- Oublier qu'il faut un démon Docker en marche pour l'exécuter.
- Croire qu'on ne peut rien régler : on peut choisir le JRE par variable.

## À retenir

- Image sans Dockerfile.
- Détecte, choisit, range en couches.
