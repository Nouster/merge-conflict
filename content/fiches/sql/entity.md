---
mot: ENTITY
titre: ENTITY
niveau: 1
voir_aussi: [TABLE, MCD, MERISE]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Une entité est une colonne d'une table."
    reponse: faux
    explication: "Une entité devient en général une table, dont chaque ligne est une occurrence."
    phrase: "Une entité devient en général une table, pas une colonne."
  - affirmation: "Une entité devient en général une table, et chaque ligne une occurrence de l'entité."
    reponse: vrai
    explication: "C'est la correspondance classique du modèle entité-association."
    phrase: "Chaque ligne d'une table décrit une occurrence de l'entité."
---

## Définition

Une **entité** est une chose du monde réel que l'on veut modéliser, comme un client ou un produit. Dans une base, elle prend en général la forme d'une table, dont chaque ligne décrit une occurrence.

## Analogie

Un fichier de fiches d'identité : la fiche est la chose qu'on décrit, chaque fiche remplie est une occurrence.

## En pratique

```sql
CREATE TABLE client (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  email TEXT UNIQUE
);
INSERT INTO client (nom, email) VALUES ('Ada', 'ada@exemple.fr');
SELECT id, nom, email FROM client;
```

## Pièges courants

- Mettre plusieurs entités différentes dans une même table.
- Confondre l'entité, qui est un concept, avec la table qui la stocke.

## À retenir

- Une entité devient en général une table, pas une colonne.
- Chaque ligne d'une table décrit une occurrence de l'entité.
- Une entité est une chose modélisée, comme un client.
