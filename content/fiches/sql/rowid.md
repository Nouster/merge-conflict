---
mot: ROWID
titre: ROWID
niveau: 2
voir_aussi: [AUTOINCREMENT, PRIMAIRE, INDEX]
docs:
  - titre: Documentation SQLite – Tables avec rowid
    url: https://www.sqlite.org/rowidtable.html
defis:
  - affirmation: "Une table SQLite sans clé déclarée n'a aucun identifiant de ligne."
    reponse: faux
    explication: "Elle a un `rowid` caché."
    phrase: "Toute table SQLite ordinaire a un `rowid`."
  - affirmation: "Une colonne `INTEGER PRIMARY KEY` est un autre nom du `rowid`."
    reponse: vrai
    explication: "Pas de stockage en double."
    phrase: "Une colonne `INTEGER PRIMARY KEY` est un autre nom du `rowid`."
---

## Définition

Le **`rowid`** est le numéro **caché** que SQLite donne à chaque ligne. C'est la clé de stockage de la table : chercher par `rowid` est le plus rapide.

## Analogie

Le numéro d'emplacement dans un entrepôt : il existe même si le carton n'a pas d'étiquette.

## En pratique

```sql
CREATE TABLE note (texte TEXT);
INSERT INTO note VALUES ('a'), ('b');
SELECT rowid, texte FROM note;            -- 1 a / 2 b
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');
SELECT rowid, id FROM client;             -- 1 | 1 : la même valeur
```

## Pièges courants

- S'appuyer sur le `rowid` d'une table sans clé déclarée : `VACUUM` peut le changer.
- Croire que toutes les bases en ont un : c'est propre à SQLite.

## À retenir

- Toute table SQLite ordinaire a un `rowid`.
- Une colonne `INTEGER PRIMARY KEY` est un autre nom du `rowid`.
