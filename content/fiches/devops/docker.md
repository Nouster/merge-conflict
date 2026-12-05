---
mot: DOCKER
titre: Docker
niveau: 2
voir_aussi: [CONTENEUR, IMAGE, VOLUME, COMPOSE]
docs:
  - titre: Documentation Docker – Get started
    url: https://docs.docker.com/get-started/
---

## Définition

**Docker** est l'outil qui a popularisé les **conteneurs**. Un `Dockerfile` décrit comment construire une **image** ; `docker build` la construit, `docker run` démarre un conteneur à partir d'elle. L'application emporte tout ce dont elle a besoin, et tourne pareil sur le poste du développeur et en production.

## Analogie

Le conteneur maritime standard : quel que soit le contenu, il se charge sur n'importe quel bateau, train ou camion.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/app.jar app.jar
EXPOSE 8080
USER 1000
ENTRYPOINT ["java", "-jar", "app.jar"]
```

```bash
docker build -t boutique:1.0 .
docker run -d -p 8080:8080 --name boutique boutique:1.0
docker ps
```

## Pièges courants

- Utiliser l'étiquette `latest` en production : on ne sait plus quelle version tourne.
- Faire tourner le conteneur en `root`.
- Mettre des secrets dans l'image.

## À retenir

- Dockerfile → image → conteneur.
- Même comportement partout.
- Versions explicites, utilisateur non root.
