---
mot: BIND
titre: "Bind"
niveau: 3
voir_aussi: [VOLUME, IMAGE, BRIDGE]
docs:
  - titre: "Docker Docs – Bind"
    url: https://docs.docker.com/engine/storage/bind-mounts/
defis:
  - affirmation: "Un port n'a qu'un écouteur par adresse."
    reponse: vrai
    explication: "**Bind** désigne l'association d'un programme à une adresse et un port, ou le montage d'un dossier de l'hôte."
    phrase: "Associer adresse ou dossier."
  - affirmation: "Écouter sur 127.0.0.1 expose le service à Internet."
    reponse: faux
    explication: "Un dossier monté en écriture peut être modifié par le conteneur."
    phrase: "Écouter sur 127.0.0.1 n'ouvre pas le service à l'extérieur."
---

## Définition

**Bind** désigne l'association d'un programme à une adresse et un port, ou le montage d'un dossier de l'hôte.

## Analogie

Réserver un guichet.

## En pratique

```bash
docker run --mount type=bind,src="$PWD",dst=/app node:22
```

## Pièges courants

- Écouter sur 127.0.0.1 n'ouvre pas le service à l'extérieur.
- Un dossier monté en écriture peut être modifié par le conteneur.

## À retenir

- Associer adresse ou dossier.
- Un port, un seul écouteur.
