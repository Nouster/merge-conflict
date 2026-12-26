---
mot: FETCH
titre: FETCH
niveau: 1
voir_aussi: [LIMIT, OFFSET, FIRST]
docs:
  - titre: Documentation PostgreSQL – SELECT
    url: https://www.postgresql.org/docs/current/sql-select.html
defis:
  - affirmation: "`FETCH FIRST 2 ROWS ONLY` fonctionne partout, y compris dans SQLite."
    reponse: faux
    explication: "SQLite et MySQL ne connaissent pas cette clause : ils utilisent LIMIT."
    phrase: "`LIMIT n` fait la même chose dans SQLite et MySQL."
  - affirmation: "Sans `ORDER BY`, « les deux premières lignes » n'ont pas de sens précis."
    reponse: vrai
    explication: "L'ordre des lignes n'est pas garanti sans tri explicite."
    phrase: "Toujours trier avant de limiter."
---

## Définition

**`FETCH`** limite le résultat d'une requête à un nombre de lignes : `FETCH FIRST n ROWS ONLY` dans la norme SQL et PostgreSQL. D'autres bases utilisent `LIMIT` pour le même besoin.

## Analogie

C'est comme ne lire que les dix premières pages d'un livre avant de s'arrêter.

## En pratique

```text
-- PostgreSQL (norme SQL)
SELECT nom FROM client ORDER BY nom FETCH FIRST 2 ROWS ONLY;

-- SQLite et MySQL
SELECT nom FROM client ORDER BY nom LIMIT 2;
```

## Pièges courants

- Utiliser `FETCH` avec SQLite ou MySQL : la syntaxe est refusée.
- Oublier `ORDER BY` : « les deux premières » ne veut alors plus rien dire.

## À retenir

- `FETCH FIRST n ROWS ONLY` limite le résultat (PostgreSQL).
- `LIMIT n` fait la même chose dans SQLite et MySQL.
- Toujours trier avant de limiter.
