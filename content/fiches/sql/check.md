---
mot: CHECK
titre: CHECK
niveau: 2
voir_aussi: [CONTRAINTE, DOMAINE, BOOLEEN]
docs:
  - titre: Documentation SQLite – CREATE TABLE (CHECK)
    url: https://www.sqlite.org/lang_createtable.html#ckconst
defis:
  - affirmation: "`CHECK (prix >= 0)` refuse un prix `NULL`."
    reponse: faux
    explication: "Une condition `NULL` passe : il faut ajouter `NOT NULL`."
    phrase: "Oublier que `NULL` passe un `CHECK` : on ajoute `NOT NULL`."
  - affirmation: "`CHECK` est vérifié à chaque `INSERT` et chaque `UPDATE`."
    reponse: vrai
    explication: "La ligne fautive est refusée."
    phrase: "`CHECK` est vérifié à chaque `INSERT` et chaque `UPDATE`."
---

## Définition

**`CHECK (condition)`** est une **contrainte** qui vérifie une condition à chaque écriture. Si la condition est fausse, la ligne est refusée.

## Analogie

Le contrôle de taille à l'entrée d'un manège : en dessous de 1,20 m, on ne monte pas.

## En pratique

```sql
CREATE TABLE produit (
  nom TEXT NOT NULL,
  prix REAL NOT NULL CHECK (prix >= 0),
  tva REAL CHECK (tva IN (0.055, 0.1, 0.2))
);
INSERT INTO produit VALUES ('Stylo', 2, 0.2);
-- INSERT INTO produit VALUES ('Sac', -5, 0.2);   -- refusé : CHECK constraint failed
```

## Pièges courants

- Oublier que `NULL` passe un `CHECK` : on ajoute `NOT NULL`.
- Mettre dans un `CHECK` une règle qui dépend d'autres tables : il ne voit que la ligne.

## À retenir

- `CHECK` est vérifié à chaque `INSERT` et chaque `UPDATE`.
- Un `CHECK` ne voit que la ligne en cours.
