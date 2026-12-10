---
mot: INSPECT
titre: docker inspect
niveau: 2
voir_aussi: [PS, CONTENEUR, IMAGE]
docs:
  - titre: Docker Docs – docker inspect
    url: https://docs.docker.com/reference/cli/docker/inspect/
defis:
  - affirmation: "`docker inspect` ne marche que sur les conteneurs."
    reponse: faux
    explication: "Il marche aussi sur les images, réseaux et volumes."
    phrase: "Il marche aussi sur les images, les réseaux et les volumes."
  - affirmation: "`--format` extrait un seul champ du JSON."
    reponse: vrai
    explication: "Pratique dans un script."
    phrase: "`--format` extrait un seul champ du JSON."
---

## Définition

`docker inspect` affiche **toute la configuration** d'un objet Docker en JSON : adresse IP, variables, montages, état, image utilisée.

## Analogie

La fiche technique complète d'une voiture, jusqu'à la pression des pneus.

## En pratique

```bash
docker inspect boutique --format '{{.State.Status}}'
docker inspect boutique --format '{{range .Mounts}}{{.Source}}{{end}}'
```

## Pièges courants

- Afficher des variables d'environnement contenant des secrets dans un ticket.
- Lire tout le JSON à l'œil au lieu d'extraire le champ utile.

## À retenir

- `--format` extrait un seul champ du JSON.
- Il marche aussi sur les images, les réseaux et les volumes.
