---
mot: CMD
titre: Instruction CMD
niveau: 2
voir_aussi: [ENTRYPOINT, DOCKERFILE, RUN]
docs:
  - titre: "Docker Docs – Dockerfile reference : CMD"
    url: https://docs.docker.com/reference/dockerfile/#cmd
defis:
  - affirmation: "Un Dockerfile peut avoir plusieurs `CMD` actives."
    reponse: faux
    explication: "Seule la dernière compte."
    phrase: "Seule la dernière `CMD` compte."
  - affirmation: "La commande tapée après `docker run image` remplace `CMD`."
    reponse: vrai
    explication: "C'est une valeur par défaut."
    phrase: "La commande tapée après `docker run image` remplace `CMD`."
---

## Définition

`CMD` fixe la **commande lancée par défaut** au démarrage du conteneur. On la remplace en tapant une autre commande après `docker run image`. Avec `ENTRYPOINT`, elle ne donne plus que les arguments.

## Analogie

Le plat du jour : servi si l'on ne commande rien d'autre.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
COPY boutique.jar /app.jar
CMD ["java", "-jar", "/app.jar"]
```

## Pièges courants

- Utiliser la forme texte (`CMD java -jar …`) : les signaux d'arrêt n'arrivent pas à Java.
- Écrire plusieurs `CMD` en croyant les enchaîner.

## À retenir

- La commande tapée après `docker run image` remplace `CMD`.
- Seule la dernière `CMD` compte.
