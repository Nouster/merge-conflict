---
mot: MAPPING
titre: Mapping de ports
niveau: 2
voir_aussi: [EXPOSE, CONTENEUR, DOCKER]
docs:
  - titre: Docker Docs – Port publishing and mapping
    url: https://docs.docker.com/engine/network/port-publishing/
defis:
  - affirmation: "Dans `-p 8080:80`, 8080 est le port à l'intérieur du conteneur."
    reponse: faux
    explication: "C'est le port de l'hôte."
    phrase: "À gauche le port de l'hôte, à droite celui du conteneur."
  - affirmation: "Deux conteneurs ne peuvent pas publier le même port de l'hôte."
    reponse: vrai
    explication: "Le second échoue."
    phrase: "Deux conteneurs ne peuvent pas publier le même port de l'hôte."
---

## Définition

Le **mapping de ports** relie un port de la **machine hôte** à un port **du conteneur** : `-p 8080:80` envoie ce qui arrive sur 8080 de l'hôte vers le port 80 à l'intérieur.

## Analogie

Un standard téléphonique : le numéro public renvoie vers un poste interne.

## En pratique

```bash
docker run -d -p 8080:80 nginx      # hôte 8080 → conteneur 80
curl http://localhost:8080
```

## Pièges courants

- Inverser les deux ports.
- Publier un port sur toutes les interfaces alors qu'il ne devait servir qu'en local.

## À retenir

- À gauche le port de l'hôte, à droite celui du conteneur.
- Deux conteneurs ne peuvent pas publier le même port de l'hôte.
