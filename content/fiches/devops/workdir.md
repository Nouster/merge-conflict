---
mot: WORKDIR
titre: Instruction WORKDIR
niveau: 2
voir_aussi: [DOCKERFILE, COPY, RUN]
docs:
  - titre: "Docker Docs – Dockerfile reference : WORKDIR"
    url: https://docs.docker.com/reference/dockerfile/#workdir
defis:
  - affirmation: "Sans `WORKDIR`, les fichiers vont dans le dossier de l'utilisateur."
    reponse: faux
    explication: "Ils vont à la racine `/`."
    phrase: "Oublier `WORKDIR` : les fichiers atterrissent à la racine `/`."
  - affirmation: "`WORKDIR` crée le dossier s'il n'existe pas."
    reponse: vrai
    explication: "Pas besoin de `mkdir`."
    phrase: "`WORKDIR` crée le dossier s'il n'existe pas."
---

## Définition

`WORKDIR` fixe le **dossier courant** pour les instructions suivantes (`RUN`, `COPY`, `CMD`) et pour le démarrage. Il crée le dossier au besoin.

## Analogie

Choisir la pièce où l'on va travailler avant de déballer ses outils.

## En pratique

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY boutique.jar .
CMD ["java", "-jar", "boutique.jar"]
```

## Pièges courants

- Oublier `WORKDIR` : les fichiers atterrissent à la racine `/`.
- Écrire `RUN cd /app` : l'effet ne dure que cette ligne.

## À retenir

- `WORKDIR` fixe le dossier courant des instructions suivantes.
- `WORKDIR` crée le dossier s'il n'existe pas.
