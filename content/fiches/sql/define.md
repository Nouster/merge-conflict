---
mot: DEFINE
titre: DEFINE
niveau: 1
voir_aussi: ["CREATE", "ALTER", "DDL", "CONTRAINTE"]
docs:
  - titre: "Documentation PostgreSQL – Définition des données"
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Le mot `DEFINE` est une instruction SQL standard pour créer des tables."
    reponse: faux
    explication: "Les tables se créent avec `CREATE TABLE`."
    phrase: "Chercher un mot `DEFINE` en SQL : il n’existe pas. MySQL a `DEFINER` pour les vues, qui est autre chose."
  - affirmation: "La règle `NOT NULL` fait partie de la définition d’une table."
    reponse: vrai
    explication: "Elle est écrite dans `CREATE TABLE`."
    phrase: "On définit avec `CREATE`, on modifie avec `ALTER`."
---

## Définition

**Définir**, c’est fixer la forme d’un objet : ses colonnes, leurs types et leurs règles. En SQL, cela se fait avec `CREATE` et `ALTER`, pas avec un mot `DEFINE`.

## Analogie

Le plan d’une maison : il fixe les pièces et leurs dimensions avant la construction.

## En pratique

```sql
CREATE TABLE produit (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  prix REAL CHECK (prix >= 0)
);
SELECT name FROM sqlite_master WHERE type = 'table';
```

## Pièges courants

- Chercher un mot `DEFINE` en SQL : il n’existe pas. MySQL a `DEFINER` pour les vues, qui est autre chose.
- Modifier la définition après coup avec `ALTER` sans vérifier les données existantes.

## À retenir

- On définit avec `CREATE`, on modifie avec `ALTER`.
- Les règles font partie de la définition.
- Une définition précise évite des données incohérentes.
