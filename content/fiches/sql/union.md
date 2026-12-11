---
mot: UNION
titre: UNION
niveau: 2
voir_aussi: [JOINTURE, SELECT, TRI]
docs:
  - titre: Documentation PostgreSQL – Combining Queries (UNION, INTERSECT, EXCEPT)
    url: https://www.postgresql.org/docs/current/queries-union.html
defis:
  - affirmation: "`UNION ALL` retire les doublons."
    reponse: faux
    explication: "C'est `UNION` ; `UNION ALL` garde tout et va plus vite."
    phrase: "`UNION` dédoublonne, `UNION ALL` non."
  - affirmation: "`UNION` empile des lignes, `JOIN` assemble des colonnes."
    reponse: vrai
    explication: "Ne pas les confondre."
    phrase: "Confondre `UNION` (lignes) et `JOIN` (colonnes)."
---

## Définition

**`UNION`** empile verticalement les résultats de deux requêtes qui ont le **même nombre de colonnes**, de types compatibles. Il supprime les doublons ; **`UNION ALL`** les garde et va plus vite. À ne pas confondre avec la jointure, qui assemble des colonnes côte à côte.

## Analogie

Réunir deux listes d'invités, celle de la mariée et celle du marié, en une seule liste, en rayant les personnes en double.

## En pratique

```sql
CREATE TABLE client (nom TEXT, email TEXT);
CREATE TABLE prospect (nom TEXT, email TEXT);
INSERT INTO client VALUES ('Ada', 'ada@ex.org');
INSERT INTO prospect VALUES ('Ada', 'ada@ex.org'), ('Linus', 'linus@ex.org');
SELECT email FROM client
UNION                       -- ada@ex.org n'apparaît qu'une fois
SELECT email FROM prospect
ORDER BY email;
```

## Pièges courants

- Utiliser `UNION` quand on sait qu'il n'y a pas de doublons : `UNION ALL` est plus rapide.
- Empiler des colonnes qui n'ont pas le même sens dans le même ordre.
- Confondre `UNION` (lignes) et `JOIN` (colonnes).

## À retenir

- Empile des résultats de même forme.
- `UNION` dédoublonne, `UNION ALL` non.
- `ORDER BY` à la fin, une seule fois.
