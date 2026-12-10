---
mot: COPY
titre: Instruction COPY
niveau: 2
voir_aussi: [DOCKERFILE, DOCKERIGNORE, CACHE]
docs:
  - titre: "Docker Docs – Dockerfile reference : COPY"
    url: https://docs.docker.com/reference/dockerfile/#copy
defis:
  - affirmation: "`COPY` peut aller chercher un fichier sur Internet."
    reponse: faux
    explication: "C'est `ADD` qui le fait ; `COPY` ne prend que des fichiers locaux."
    phrase: "`COPY` ne prend que des fichiers locaux ; `ADD` sait aussi télécharger."
  - affirmation: "Copier le `pom.xml` avant le code garde le cache des dépendances."
    reponse: vrai
    explication: "Le code change plus souvent."
    phrase: "Copier le `pom.xml` avant le code garde le cache des dépendances."
---

## Définition

`COPY` ajoute des **fichiers du projet** dans l'image. On copie d'abord ce qui change peu (le `pom.xml`), puis le code, pour que le cache serve au maximum.

## Analogie

Mettre les meubles dans le camion avant les cartons fragiles du dernier moment.

## En pratique

```dockerfile
FROM maven:3.9-eclipse-temurin-21
WORKDIR /src
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B package
```

## Pièges courants

- `COPY . .` sans `.dockerignore` : on embarque `.git` et des secrets.
- Copier tout le code en premier : chaque changement retélécharge les dépendances.

## À retenir

- Copier le `pom.xml` avant le code garde le cache des dépendances.
- `COPY` ne prend que des fichiers locaux ; `ADD` sait aussi télécharger.
