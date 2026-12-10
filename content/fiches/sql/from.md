---
mot: FROM
titre: FROM
niveau: 1
voir_aussi: [SELECT, TABLE, WHERE]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "La base lit le `SELECT` avant le `FROM`."
    reponse: faux
    explication: "Elle part du `FROM`, filtre avec `WHERE`, puis choisit les colonnes."
    phrase: "La base part du `FROM`, puis filtre, puis choisit les colonnes."
  - affirmation: "`SELECT 1 + 1` marche sans `FROM` en SQLite."
    reponse: vrai
    explication: "Sans table, on calcule une seule ligne."
    phrase: "Oublier que `SELECT 1 + 1` marche sans `FROM` en SQLite mais pas partout."
---

## Définition

**`FROM`** nomme la **table** d'où viennent les lignes. Il suit la liste des colonnes : `SELECT nom FROM client`.

## Analogie

L'adresse sur une lettre : sans elle, le facteur ne sait pas où aller chercher.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon');
SELECT nom FROM client WHERE ville = 'Lyon';
SELECT 1 + 1;   -- pas de table : une seule ligne
```

## Pièges courants

- Se tromper de table : l'erreur « no such column » vient souvent de là.
- Oublier que `SELECT 1 + 1` marche sans `FROM` en SQLite mais pas partout.

## À retenir

- `FROM` nomme la table où lire.
- La base part du `FROM`, puis filtre, puis choisit les colonnes.
