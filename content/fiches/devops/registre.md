---
mot: REGISTRE
titre: Registre d'images
niveau: 2
voir_aussi: [IMAGE, DOCKER, ARTEFACT]
docs:
  - titre: Documentation Docker – Registry
    url: https://docs.docker.com/registry/
defis:
  - affirmation: "Sans adresse de registre, Docker utilise Docker Hub."
    reponse: vrai
    explication: "C'est le registre par défaut."
    phrase: "Sans adresse, c'est Docker Hub."
  - affirmation: "Ne pousser que `latest` permet de revenir facilement en arrière."
    reponse: faux
    explication: "Impossible de savoir quelle version tourne."
    phrase: "Ne pousser que `latest` : impossible de savoir quelle version tourne, ni de revenir en arrière."
---

## Définition

Un **registre** stocke et distribue les **images** de conteneurs : on y pousse l'image construite par la CI, et les serveurs l'y récupèrent pour la lancer. Docker Hub, GitHub Container Registry (`ghcr.io`) et ceux des clouds sont les plus courants.

## Analogie

Un entrepôt de colis : l'usine y dépose les cartons étiquetés, les magasins viennent chercher la version qu'il leur faut.

## En pratique

```bash
docker build -t ghcr.io/acme/api:1.4.0 .
docker push ghcr.io/acme/api:1.4.0     # envoyer l'image au registre
docker pull ghcr.io/acme/api:1.4.0     # la récupérer sur le serveur
```

## Pièges courants

- Ne pousser que `latest` : impossible de savoir quelle version tourne, ni de revenir en arrière.
- Un registre public pour une image qui contient du code ou des secrets de l'entreprise.

## À retenir

- Stocke et distribue les images.
- Une étiquette de version par image poussée.
- Sans adresse, c'est Docker Hub.
