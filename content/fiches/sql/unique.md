---
mot: UNIQUE
titre: UNIQUE
niveau: 2
voir_aussi: [CONTRAINTE, PRIMAIRE, INDEX]
docs:
  - titre: Documentation PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS
---

## Définition

La contrainte **`UNIQUE`** interdit **deux fois la même valeur** dans une colonne (ou une combinaison de colonnes). La base refuse l'`INSERT` ou l'`UPDATE` qui créerait un doublon.

## Analogie

Un numéro de plaque d'immatriculation : deux voitures ne peuvent pas avoir le même.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, email TEXT UNIQUE);
INSERT INTO compte (id, email) VALUES (1, 'ada@exemple.fr');
-- INSERT INTO compte VALUES (2, 'ada@exemple.fr');  → refusé : UNIQUE constraint failed
```

## Pièges courants

- Vérifier les doublons seulement dans le code Java : deux requêtes simultanées passent quand même.
- Oublier que plusieurs NULL sont en général acceptés.

## À retenir

- Pas deux fois la même valeur.
- La base le garantit, même en cas d'accès simultanés.
