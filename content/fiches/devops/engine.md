---
mot: ENGINE
titre: "Docker Engine"
niveau: 2
voir_aussi: [SLIM, IMAGE, COMPOSE]
docs:
  - titre: "Docker Docs – Docker Engine"
    url: https://docs.docker.com/reference/cli/dockerd/
defis:
  - affirmation: "Le moteur Docker exécute les conteneurs."
    reponse: vrai
    explication: "Le **Docker Engine** est le moteur qui construit les images et exécute les conteneurs."
    phrase: "Exécute les conteneurs."
  - affirmation: "L'accès au démon Docker n'a rien de sensible."
    reponse: faux
    explication: "L'accès au moteur équivaut à un accès administrateur."
    phrase: "Docker Desktop n'est pas le moteur seul : il l'embarque dans une application."
---

## Définition

Le **Docker Engine** est le moteur qui construit les images et exécute les conteneurs.

## Analogie

Le moteur sous le capot.

## En pratique

```bash
docker info --format '{{.ServerVersion}}'
```

## Pièges courants

- Docker Desktop n'est pas le moteur seul : il l'embarque dans une application.
- L'accès au moteur équivaut à un accès administrateur.

## À retenir

- Exécute les conteneurs.
- Piloté par le client.
