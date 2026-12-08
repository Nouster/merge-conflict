---
mot: ENTRYPOINT
titre: ENTRYPOINT
niveau: 2
voir_aussi: [IMAGE, CONTENEUR, DOCKER]
docs:
  - titre: Référence Dockerfile – ENTRYPOINT
    url: https://docs.docker.com/reference/dockerfile/#entrypoint
defis:
  - affirmation: "Avec la forme texte d'`ENTRYPOINT`, l'application ne reçoit pas le signal d'arrêt."
    reponse: vrai
    explication: "Un shell s'intercale ; on utilise la forme tableau."
    phrase: "La forme texte (`ENTRYPOINT java -jar app.jar`) lance un shell : l'application ne reçoit pas le signal d'arrêt et s'arrête brutalement."
  - affirmation: "Les arguments de `docker run` s'ajoutent à la commande définie dans `CMD`."
    reponse: faux
    explication: "Ils remplacent toute la commande."
    phrase: "Mettre la commande dans `CMD` puis passer des arguments au `docker run` : ils remplacent toute la commande."
---

## Définition

**`ENTRYPOINT`** fixe la **commande lancée au démarrage** du conteneur. `CMD`, à côté, donne des **arguments par défaut** que l'on peut remplacer au `docker run`.

## Analogie

Le métier d'un employé (ENTRYPOINT) et sa tâche du jour (CMD) : on change facilement la tâche, pas le métier.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY target/app.jar /app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]
CMD ["--server.port=8080"]          # remplaçable : docker run api --server.port=9090
```

## Pièges courants

- La forme texte (`ENTRYPOINT java -jar app.jar`) lance un shell : l'application ne reçoit pas le signal d'arrêt et s'arrête brutalement.
- Mettre la commande dans `CMD` puis passer des arguments au `docker run` : ils remplacent toute la commande.

## À retenir

- La commande de démarrage du conteneur.
- CMD pour les arguments par défaut.
- Toujours la forme tableau JSON, entre crochets.
