---
mot: SHARDING
titre: Sharding
niveau: 3
voir_aussi: [REPLICA, INDEX, JOINTURE]
docs:
  - titre: Wikipédia – Shard (architecture de base de données)
    url: https://en.wikipedia.org/wiki/Shard_(database_architecture)
defis:
  - affirmation: "Le sharding copie toute la base sur chaque serveur."
    reponse: faux
    explication: "Chaque serveur n'a qu'une partie des lignes ; la copie, c'est la réplication."
    phrase: "Chaque fragment n'a qu'une partie des lignes."
  - affirmation: "Une requête qui doit lire tous les fragments devient lente."
    reponse: vrai
    explication: "Le choix de la clé de découpe est crucial."
    phrase: "Une requête qui lit tous les fragments devient lente."
---

## Définition

Le **sharding** découpe une très grosse base en **fragments** (*shards*) répartis sur **plusieurs serveurs** : par exemple les clients A à M ici, N à Z là. Chaque serveur ne porte qu'une partie des lignes.

## Analogie

Les guichets d'une préfecture par lettre du nom : chacun ne traite qu'une partie des dossiers.

## En pratique

```sql
-- Chaque fragment a la même table, mais pas les mêmes lignes
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT,
  CHECK (substr(nom, 1, 1) BETWEEN 'A' AND 'M'));   -- fragment « A à M »
INSERT INTO client (nom) VALUES ('Ada');
```

## Pièges courants

- Le mettre en place trop tôt : une seule base bien indexée tient souvent très longtemps.
- Choisir une clé de découpe qui oblige à interroger tous les fragments.

## À retenir

- Chaque fragment n'a qu'une partie des lignes.
- Une requête qui lit tous les fragments devient lente.
