---
mot: DETACHE
titre: Mode détaché (-d)
niveau: 2
voir_aussi: [ATTACH, STDOUT, DOCKER]
docs:
  - titre: "Docker Docs – docker container run : detached mode"
    url: https://docs.docker.com/reference/cli/docker/container/run/#detach
defis:
  - affirmation: "En mode détaché, les logs du conteneur sont perdus."
    reponse: faux
    explication: "`docker logs` les montre toujours."
    phrase: "`docker logs` montre toujours ce qu'il affiche."
  - affirmation: "`-d` rend la main au terminal tout de suite."
    reponse: vrai
    explication: "Le conteneur tourne en arrière-plan."
    phrase: "`-d` rend la main au terminal tout de suite."
---

## Définition

Le **mode détaché** (`-d`) lance un conteneur **en arrière-plan** : le terminal est libre. On lit ensuite ses sorties avec `docker logs`.

## Analogie

Mettre un plat au four et quitter la cuisine : il cuit sans qu'on le regarde.

## En pratique

```bash
docker run -d --name boutique -p 8080:8080 boutique:1.4.0
docker logs -f boutique
```

## Pièges courants

- Lancer sans `-d` puis fermer le terminal : le conteneur s'arrête.
- Croire que rien ne marche parce que le terminal n'affiche rien.

## À retenir

- `-d` rend la main au terminal tout de suite.
- `docker logs` montre toujours ce qu'il affiche.
