---
mot: DOCKERFILE
titre: Dockerfile
niveau: 2
voir_aussi: [IMAGE, COUCHE, DOCKER]
docs:
  - titre: Docker Docs – Dockerfile reference
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "L'ordre des instructions d'un Dockerfile ne change rien."
    reponse: faux
    explication: "Il change ce que le cache réutilise."
    phrase: "L'ordre des instructions change ce que le cache réutilise."
  - affirmation: "Un Dockerfile commence par `FROM`."
    reponse: vrai
    explication: "L'image de base."
    phrase: "Un Dockerfile commence par `FROM`."
---

## Définition

Un **Dockerfile** est un fichier texte d'**instructions** pour construire une image : `FROM` (la base), `COPY` (les fichiers), `RUN` (les commandes), `CMD` (le lancement). `docker build` le lit de haut en bas.

## Analogie

Une recette de cuisine : ingrédients d'abord, étapes dans l'ordre.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/boutique.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]
```

## Pièges courants

- Copier tout le code avant d'installer les dépendances : le cache ne sert plus.
- Mettre un secret dans une instruction : il reste dans l'image.

## À retenir

- Un Dockerfile commence par `FROM`.
- L'ordre des instructions change ce que le cache réutilise.
