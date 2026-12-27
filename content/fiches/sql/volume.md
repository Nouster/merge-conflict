---
mot: VOLUME
titre: VOLUME
niveau: 2
voir_aussi: [CONTAINER, SAUVEGARDE, DISK]
docs:
  - titre: Documentation Docker – volumes
    url: https://docs.docker.com/engine/storage/volumes/
defis:
  - affirmation: "« Un volume Docker est une sauvegarde de la base. »"
    reponse: faux
    explication: "Un volume est un espace de stockage, pas une copie de sécurité."
    phrase: "Un volume n'est pas une sauvegarde : il faut une copie séparée."
  - affirmation: "« Un volume Docker garde les données après la suppression du conteneur. »"
    reponse: vrai
    explication: "C'est le rôle du volume : il vit en dehors du conteneur."
    phrase: "Un volume Docker garde les données après la suppression du conteneur."
---

## Définition

Un **volume** Docker est un espace de stockage géré par Docker, séparé du conteneur. Un volume Docker garde les données après la suppression du conteneur, ce qui permet de relancer une base sans rien perdre.

## Analogie

Un classeur séparé du bureau : on peut changer de bureau, le classeur reste.

## En pratique

```text
docker volume create pgdata
docker run -d -v pgdata:/var/lib/postgresql/data postgres:16
```

## Pièges courants

- Un volume n'est pas une sauvegarde : il faut une copie séparée.
- `docker compose down -v` supprime les volumes, donc les données de la base.

## À retenir

- Un volume Docker garde les données après la suppression du conteneur.
- `docker volume create` crée le volume ; `-v nom:chemin` le monte dans le conteneur.
- Sauvegarder séparément : un volume peut être effacé par erreur.
