---
mot: USER
titre: Instruction USER
niveau: 2
voir_aussi: [DOCKERFILE, CONTENEUR, SECRET]
docs:
  - titre: "Docker Docs – Dockerfile reference : USER"
    url: https://docs.docker.com/reference/dockerfile/#user
defis:
  - affirmation: "Un conteneur qui tourne en root est sans risque, car il est isolé."
    reponse: faux
    explication: "Une faille donne alors bien plus de pouvoir."
    phrase: "Un conteneur en root donne plus de pouvoir à une faille."
  - affirmation: "`USER` change le compte pour les instructions suivantes et au démarrage."
    reponse: vrai
    explication: "On le place vers la fin."
    phrase: "`USER` change le compte pour les instructions suivantes et au démarrage."
---

## Définition

`USER` choisit le **compte** sous lequel tournent les instructions suivantes et le conteneur. Par défaut c'est **root** ; on crée un compte sans droits pour l'appli.

## Analogie

Donner au stagiaire un badge visiteur plutôt que le passe-partout.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
RUN useradd --system --uid 10001 appli
COPY --chown=appli boutique.jar /app/boutique.jar
USER appli
CMD ["java", "-jar", "/app/boutique.jar"]
```

## Pièges courants

- Laisser l'appli tourner en root par défaut.
- Placer `USER` trop tôt : les installations suivantes échouent faute de droits.

## À retenir

- `USER` change le compte pour les instructions suivantes et au démarrage.
- Un conteneur en root donne plus de pouvoir à une faille.
