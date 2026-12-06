---
mot: COLONNE
titre: Colonne
niveau: 1
voir_aussi: [TABLE, LIGNE, SCHEMA]
docs:
  - titre: Documentation PostgreSQL – Table Basics
    url: https://www.postgresql.org/docs/current/ddl-basics.html
---

## Définition

Une **colonne** est une information présente dans **chaque ligne** d'une table, avec un **nom** et un **type**. Elle peut porter des contraintes (`NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`). On en ajoute une à une table existante avec `ALTER TABLE … ADD COLUMN`.

## Analogie

Une colonne d'un registre des naissances : « date », « prénom », « commune ». Chaque ligne la remplit, toujours avec le même genre d'information.

## En pratique

```sql
CREATE TABLE eleve (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
ALTER TABLE eleve ADD COLUMN email TEXT;
INSERT INTO eleve (id, nom, email) VALUES (1, 'Ada', 'ada@example.org');
SELECT name, type FROM pragma_table_info('eleve');   -- liste des colonnes (SQLite)
```

## Pièges courants

- Créer des colonnes numérotées (`tel1`, `tel2`, `tel3`) : il faut une autre table.
- Choisir des noms ambigus (`data`, `info`, `valeur`).
- Ajouter une colonne `NOT NULL` sans valeur par défaut à une table déjà remplie.

## À retenir

- Nom + type + contraintes.
- Une seule information par colonne.
- `ALTER TABLE … ADD COLUMN` pour faire évoluer.
