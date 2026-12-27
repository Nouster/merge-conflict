---
mot: CONTAINER
titre: CONTAINER
niveau: 2
voir_aussi: [DATABASE, SERVER, SCRIPT]
docs:
  - titre: Documentation Docker – Premiers pas
    url: https://docs.docker.com/get-started/
defis:
  - affirmation: "Un conteneur de test modifie la vraie base de production."
    reponse: faux
    explication: "Il a ses propres fichiers, séparés de la machine hôte."
    phrase: "Processus isolé avec ses fichiers, dans lequel on lance une base de test."
  - affirmation: "Un conteneur de test peut être jeté après usage."
    reponse: vrai
    explication: "Avec `--rm`, il est supprimé à l'arrêt."
    phrase: "Il est supprimé à l'arrêt."
---

## Définition

Un **conteneur** est un processus isolé qui a ses propres fichiers. Pour les bases de données, on en lance une pour tester une requête ou une migration, sans toucher à une base réelle.

## Analogie

C'est une maquette de salle de réunion : on y teste la disposition des chaises, et on la range sans que la vraie salle ne change. L'analogie s'arrête là, car un conteneur a aussi son propre système de fichiers.

## En pratique

```text
# Lancer un PostgreSQL de test, supprimé à l'arrêt (--rm)
docker run --rm -e POSTGRES_PASSWORD=secret -p 5432:5432 postgres:16

# Se connecter depuis une autre fenêtre
psql -h localhost -U postgres
```

## Pièges courants

- Croire qu'une base dans un conteneur est la base de la machine : elle est séparée.
- Oublier que sans volume, les données disparaissent avec le conteneur.

## À retenir

- Conteneur = processus isolé avec ses fichiers.
- Idéal pour tester une base sans risque.
- Sans `--rm` ni volume, les données partent avec lui.
- Processus isolé avec ses fichiers, dans lequel on lance une base de test.
- Il est supprimé à l'arrêt.
