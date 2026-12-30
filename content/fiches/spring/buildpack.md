---
mot: BUILDPACK
titre: Buildpack
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Buildpack
  url: https://docs.spring.io/spring-boot/reference/packaging/container-images/cloud-native-buildpacks.html
defis:
- affirmation: La construction a besoin d'un démon Docker ou compatible.
  reponse: vrai
  explication: L'image est construite sans écrire de Dockerfile.
  phrase: L'image est construite sans écrire de Dockerfile.
- affirmation: Les buildpacks génèrent un Dockerfile qu'il faut versionner.
  reponse: faux
  explication: Il n'y en a pas, on règle la construction par la configuration du plugin.
  phrase: 'Chercher le Dockerfile produit : il n''y en a pas, on règle la construction par la configuration du plugin.'
---

## Définition

Un buildpack est **un programme qui transforme le code ou le jar en image de conteneur** sans Dockerfile. Il détecte le langage et fournit une base d'exécution maintenue.

## Analogie

Un traiteur qui voit les ingrédients et choisit lui-même la recette et l'emballage.

## En pratique

```bash
# construit l'image sans Dockerfile, grâce aux buildpacks Paketo
./mvnw spring-boot:build-image \
  -Dspring-boot.build-image.imageName=demo:1.0
docker run -p 8080:8080 demo:1.0
```

## Pièges courants

- Chercher le Dockerfile produit : il n'y en a pas, on règle la construction par la configuration du plugin.
- Lancer la construction sans démon de conteneurs : la tâche a besoin de Docker ou d'un équivalent.

## À retenir

- L'image est construite sans écrire de Dockerfile.
- La configuration passe par le plugin Maven ou Gradle.
