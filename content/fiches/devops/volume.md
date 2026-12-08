---
mot: VOLUME
titre: Volume
niveau: 2
voir_aussi: [CONTENEUR, DOCKER, COMPOSE]
docs:
  - titre: Documentation Docker – Volumes
    url: https://docs.docker.com/engine/storage/volumes/
defis:
  - affirmation: "Une base en conteneur sans volume garde ses données après suppression du conteneur."
    reponse: faux
    explication: "Tout est perdu."
    phrase: "Lancer une base en conteneur sans volume : tout est perdu à la suppression."
  - affirmation: "Un volume se sauvegarde comme n'importe quelle donnée."
    reponse: vrai
    explication: "Il survit au conteneur, pas à une panne disque."
    phrase: "À sauvegarder comme n'importe quelle donnée."
---

## Définition

Un **volume** est un espace de stockage géré par Docker, **indépendant du cycle de vie** du conteneur : quand le conteneur est supprimé, les données restent. Indispensable pour une base de données en conteneur. On peut aussi monter un dossier de la machine hôte (*bind mount*), pratique en développement.

## Analogie

Un casier à la consigne d'une gare : on change de train autant qu'on veut, les bagages restent au même endroit.

## En pratique

```bash
docker volume create donnees-pg
docker run -d --name pg -v donnees-pg:/var/lib/postgresql/data -e POSTGRES_PASSWORD=dev postgres:16
docker rm -f pg                        # le conteneur disparaît…
docker run -d --name pg -v donnees-pg:/var/lib/postgresql/data -e POSTGRES_PASSWORD=dev postgres:16
docker volume ls                       # …les données sont toujours là
```

## Pièges courants

- Lancer une base en conteneur sans volume : tout est perdu à la suppression.
- Oublier de sauvegarder les volumes.
- Partager un même volume entre deux bases qui écrivent en même temps.

## À retenir

- Stockage qui survit au conteneur.
- Obligatoire pour les données à garder.
- À sauvegarder comme n'importe quelle donnée.
