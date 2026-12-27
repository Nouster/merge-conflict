---
mot: LAYER
titre: "Couche d'image"
niveau: 3
voir_aussi: [DIGEST, SLIM, DOCKER]
docs:
  - titre: "Docker Docs – Couche d'image"
    url: https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/
defis:
  - affirmation: "Une couche peut être réutilisée depuis le cache."
    reponse: vrai
    explication: "Elles sont mises en cache."
    phrase: "Une par instruction."
  - affirmation: "Effacer un fichier plus tard l'enlève de la couche d'origine."
    reponse: faux
    explication: "Copier tout avant les dépendances casse le cache."
    phrase: "Effacer un fichier dans une couche suivante ne l'enlève pas de la précédente."
---

## Définition

Une **couche** est l'ensemble des fichiers ajoutés par une instruction. Elles sont mises en cache.

## Analogie

Les calques d'un dessin.

## En pratique

```dockerfile
FROM node:22-alpine
COPY package.json .
RUN npm install
```

## Pièges courants

- Effacer un fichier dans une couche suivante ne l'enlève pas de la précédente.
- Copier tout avant les dépendances casse le cache.

## À retenir

- Une par instruction.
- Mise en cache.
