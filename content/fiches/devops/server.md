---
mot: SERVER
titre: "Serveur Docker"
niveau: 2
voir_aussi: [CHECKLIST, FTP, MIGRATION]
docs:
  - titre: "Docker Docs – Serveur Docker"
    url: https://docs.docker.com/get-started/docker-overview/
defis:
  - affirmation: "Le client Docker peut piloter un serveur distant."
    reponse: vrai
    explication: "Le **serveur** Docker est la partie démon qui gère images, réseaux et conteneurs."
    phrase: "Fait le travail."
  - affirmation: "Le serveur Docker est forcément sur sa machine."
    reponse: faux
    explication: "Ouvrir son API sans TLS est très dangereux."
    phrase: "Le serveur n'est pas forcément sur la même machine que le client."
---

## Définition

Le **serveur** Docker est la partie démon qui gère images, réseaux et conteneurs.

## Analogie

La cuisine derrière le comptoir.

## En pratique

```bash
docker version --format '{{.Server.Version}}'
```

## Pièges courants

- Le serveur n'est pas forcément sur la même machine que le client.
- Ouvrir son API sans TLS est très dangereux.

## À retenir

- Fait le travail.
- Reçoit les commandes.
