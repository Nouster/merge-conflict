---
mot: VOLUME
titre: "Volume Docker"
niveau: 3
voir_aussi: [DOCKER, CONTAINERS, DATABASE, IMAGE]
docs:
  - titre: "Docker – Volumes"
    url: https://docs.docker.com/engine/storage/volumes/
defis:
  - affirmation: "L'option `-v` de `down` supprime les volumes nommés."
    reponse: vrai
    explication: "Ils sont sinon conservés."
    phrase: "`docker compose down -v` supprime les volumes nommés du fichier."
  - affirmation: "Un simple `docker compose down` efface les volumes nommés."
    reponse: faux
    explication: "Il les conserve."
    phrase: "Croire que `docker compose down` supprime les volumes nommés."
---

## Définition

Un volume est **un espace de stockage géré par Docker, hors du conteneur**. Les données survivent au conteneur, ce qui compte pour une base de test.

## Analogie

Un disque dur externe : on change d'ordinateur, les fichiers restent.

## En pratique

```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: test
    volumes:
      - pgdata:/var/lib/postgresql/data   # survit au conteneur
volumes:
  pgdata:
```

## Pièges courants

- Réutiliser un volume entre deux campagnes et garder d'anciennes données.
- Croire que `docker compose down` supprime les volumes nommés.

## À retenir

- `docker compose down -v` supprime les volumes nommés du fichier.
- Une base de test doit repartir propre.
