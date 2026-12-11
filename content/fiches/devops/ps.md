---
mot: PS
titre: docker ps
niveau: 2
voir_aussi: [CONTENEUR, DOCKER, INSPECT]
docs:
  - titre: Docker Docs – docker container ls
    url: https://docs.docker.com/reference/cli/docker/container/ls/
defis:
  - affirmation: "`docker ps` montre aussi les conteneurs arrêtés."
    reponse: faux
    explication: "Il faut ajouter `-a`."
    phrase: "`docker ps -a` montre aussi les conteneurs arrêtés."
  - affirmation: "La colonne STATUS dit depuis quand le conteneur tourne."
    reponse: vrai
    explication: "Ou pourquoi il s'est arrêté."
    phrase: "La colonne STATUS dit depuis quand il tourne, ou pourquoi il s'est arrêté."
---

## Définition

`docker ps` liste les **conteneurs en marche** : identifiant, image, ports, état. Avec `-a`, il montre aussi ceux qui sont **arrêtés**.

## Analogie

La liste des présents à l'appel ; avec `-a`, aussi les absents.

## En pratique

```bash
docker ps
docker ps -a --format '{{.Names}}  {{.Status}}'
```

## Pièges courants

- Chercher un conteneur planté sans `-a`.
- Laisser s'accumuler des dizaines de conteneurs arrêtés.

## À retenir

- `docker ps -a` montre aussi les conteneurs arrêtés.
- La colonne STATUS dit depuis quand il tourne, ou pourquoi il s'est arrêté.
