---
mot: COLUMN
titre: COLUMN
niveau: 2
voir_aussi: [TABLE, TUPLE]
docs:
  - titre: Documentation PostgreSQL – CREATE TABLE
    url: https://www.postgresql.org/docs/current/sql-createtable.html
defis:
  - affirmation: "Une colonne est un enregistrement : une ligne de données."
    reponse: faux
    explication: "Une ligne est un enregistrement ; une colonne est un attribut."
    phrase: "Confondre colonne et ligne : une ligne est un enregistrement, une colonne un attribut."
  - affirmation: "Une colonne est un attribut d'une table, avec un nom et un type."
    reponse: vrai
    explication: "Chaque ligne a une valeur pour chaque colonne."
    phrase: "Une colonne est un attribut : elle porte un nom et un type."
---

## Définition

**Une colonne** est un champ d'une table : elle porte un nom et un type, et chaque ligne a une valeur pour elle. Dans une requête, on la désigne par son nom, éventuellement précédé de celui de la table, comme `client.nom`.

## Analogie

Une colonne d'un tableur : elle a un en-tête, et tous ses éléments sont du même genre. L'analogie tient tant qu'on ne pense pas à la structure SQL, qui fixe le type avant d'enregistrer les lignes.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client VALUES (1, 'Ada', 'Lyon');

SELECT client.nom, client.ville
FROM client;
```

## Pièges courants

- Confondre colonne et ligne : une ligne est un enregistrement, une colonne un attribut.
- Croire qu'une colonne peut mélanger les types : elle a en général un type fixé à la création (SQLite est plus souple).

## À retenir

- Une colonne est un attribut : elle porte un nom et un type.
- Une ligne représente un enregistrement complet.
- On désigne une colonne par `table.colonne` quand le nom est ambigu.
