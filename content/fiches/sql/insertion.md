---
mot: INSERTION
titre: INSERTION
niveau: 1
voir_aussi: [INSERT, VALUES, UPDATE]
docs:
  - titre: Documentation PostgreSQL – INSERT
    url: https://www.postgresql.org/docs/current/sql-insert.html
defis:
  - affirmation: "INSERT remplace toujours la ligne qui existe déjà."
    reponse: faux
    explication: "Un INSERT simple échoue en cas de conflit ; seul INSERT OR REPLACE (SQLite) remplace."
    phrase: "Un INSERT simple échoue en cas de conflit au lieu de remplacer."
  - affirmation: "INSERT INTO table (colonnes) VALUES (...) ajoute une nouvelle ligne."
    reponse: vrai
    explication: "C'est la forme standard de l'insertion."
    phrase: "INSERT INTO ajoute une nouvelle ligne."
---

## Définition

Une **insertion** ajoute de nouvelles lignes dans une table, avec `INSERT INTO table (colonnes) VALUES (…)`. Les colonnes non renseignées prennent leur valeur par défaut, ou `NULL`.

## Analogie

Ajouter une fiche neuve dans un classeur : on écrit les renseignements sur une fiche vierge, on ne réécrit pas une fiche existante.

## En pratique

```sql
CREATE TABLE livre (id INTEGER PRIMARY KEY, titre TEXT NOT NULL, annee INTEGER);
INSERT INTO livre (titre, annee) VALUES ('Emma', 1815), ('Dune', 1965);
SELECT titre, annee FROM livre ORDER BY annee;
```

## Pièges courants

- Écrire `INSERT` sans liste de colonnes : le code casse si l'ordre des colonnes change.
- Insérer deux fois la même ligne quand aucune contrainte `UNIQUE` ne l'interdit.

## À retenir

- Un INSERT simple échoue en cas de conflit au lieu de remplacer.
- INSERT INTO ajoute une nouvelle ligne.
- Toujours nommer les colonnes dans l'INSERT.
