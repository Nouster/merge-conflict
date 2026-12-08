---
mot: LIMIT
titre: LIMIT
niveau: 1
voir_aussi: [SELECT, WHERE, COUNT]
docs:
  - titre: Documentation PostgreSQL – LIMIT et OFFSET
    url: https://www.postgresql.org/docs/current/queries-limit.html
defis:
  - affirmation: "`TOP 3` fonctionne en PostgreSQL et SQLite."
    reponse: faux
    explication: "C'est la syntaxe de SQL Server."
    phrase: "Écrire `TOP 3` : c'est la syntaxe de SQL Server, pas celle de PostgreSQL ou SQLite."
  - affirmation: "`LIMIT` sans `ORDER BY` peut garder des lignes différentes à chaque exécution."
    reponse: vrai
    explication: "Il faut toujours trier."
    phrase: "Toujours avec un `ORDER BY`."
---

## Définition

**`LIMIT n`** garde seulement les **n premières lignes** du résultat. Avec `ORDER BY`, on obtient un « top n » ; avec `OFFSET`, une page de résultats.

## Analogie

Demander « les trois premiers du classement » : il faut d'abord un classement, sinon « premiers » ne veut rien dire.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('clavier', 49), ('souris', 19), ('écran', 199), ('câble', 9);

SELECT nom, prix FROM produit
ORDER BY prix DESC
LIMIT 3;                 -- écran, clavier, souris
```

## Pièges courants

- Oublier `ORDER BY` : les lignes gardées changent d'une exécution à l'autre.
- Écrire `TOP 3` : c'est la syntaxe de SQL Server, pas celle de PostgreSQL ou SQLite.

## À retenir

- Garde les n premières lignes.
- Toujours avec un `ORDER BY`.
