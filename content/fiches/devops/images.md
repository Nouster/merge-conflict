---
mot: IMAGES
titre: "Images locales"
niveau: 3
voir_aussi: [REMOVE, EXEC, SCALE]
docs:
  - titre: "Docker Docs – Images locales"
    url: https://docs.docker.com/reference/cli/docker/image/ls/
defis:
  - affirmation: "`docker images` liste les images locales."
    reponse: vrai
    explication: "`docker images` liste les **images** présentes sur la machine, avec tags et tailles."
    phrase: "Liste locale."
  - affirmation: "Supprimer un conteneur supprime son image."
    reponse: faux
    explication: "Les images sans tag prennent de la place."
    phrase: "Supprimer un conteneur ne supprime pas l'image."
---

## Définition

`docker images` liste les **images** présentes sur la machine, avec tags et tailles.

## Analogie

L'étagère des moules.

## En pratique

```bash
docker images
docker image prune
```

## Pièges courants

- Supprimer un conteneur ne supprime pas l'image.
- Les images sans tag prennent de la place.

## À retenir

- Liste locale.
- À nettoyer.
