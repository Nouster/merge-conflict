---
mot: CLIENT
titre: "Client Docker"
niveau: 2
voir_aussi: [MOUNT, ENGINE, COMPOSE]
docs:
  - titre: "Docker Docs – Client Docker"
    url: https://docs.docker.com/get-started/docker-overview/
defis:
  - affirmation: "La commande docker parle à un démon."
    reponse: vrai
    explication: "Il transmet les demandes au démon qui fait le travail."
    phrase: "Envoie les ordres."
  - affirmation: "La commande docker exécute elle-même les conteneurs."
    reponse: faux
    explication: "Exposer l'API du démon sur le réseau donne le contrôle de la machine."
    phrase: "Le client ne fait pas tourner les conteneurs : le démon s'en charge."
---

## Définition

Le **client** Docker est la commande `docker`. Il transmet les demandes au démon qui fait le travail.

## Analogie

La télécommande et la télévision.

## En pratique

```bash
docker version   # sections Client et Server
```

## Pièges courants

- Le client ne fait pas tourner les conteneurs : le démon s'en charge.
- Exposer l'API du démon sur le réseau donne le contrôle de la machine.

## À retenir

- Envoie les ordres.
- Le démon exécute.
