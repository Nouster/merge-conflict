---
mot: SEEK
titre: SEEK (recherche par index)
niveau: 3
voir_aussi: [INDEX, BTREE, COST]
docs:
  - titre: SQLite – EXPLAIN QUERY PLAN
    url: https://www.sqlite.org/eqp.html
defis:
  - affirmation: "Un index scan signale toujours une requête mal écrite."
    reponse: faux
    explication: "Lire presque toute la table par un index est parfois le meilleur choix."
    phrase: "Un scan n'est pas forcément mauvais : il est normal quand la requête lit presque toute la table."
  - affirmation: "Un seek n'est pas toujours plus rapide que le scan."
    reponse: vrai
    explication: "Si beaucoup de lignes sont ramenées, un scan peut coûter moins cher."
    phrase: "Un seek n'est pas toujours plus rapide : s'il ramène beaucoup de lignes, un scan peut coûter moins cher."
---

## Définition

Un **seek** (recherche par index) va directement aux lignes voulues en suivant l'arbre de l'index. Un **scan** lit l'index ou la table en entier pour trouver les lignes.

## Analogie

Chercher « Lyon » dans un annuaire classé par ville (seek), plutôt que de lire toutes les pages une à une (scan).

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, ville TEXT);
CREATE INDEX idx_ville ON client (ville);

-- SQLite : la sortie annonce SEARCH … USING INDEX (un seek)
EXPLAIN QUERY PLAN SELECT * FROM client WHERE ville = 'Lyon';
```

## Pièges courants

- Un seek n'est pas toujours plus rapide : s'il ramène beaucoup de lignes, un scan peut coûter moins cher.
- Un scan n'est pas forcément mauvais : il est normal quand la requête lit presque toute la table.

## À retenir

- Seek : quelques lignes ciblées grâce à l'index.
- Scan : lecture large, parfois préférable.
- SQL Server affiche « Index Seek » ; SQLite affiche « SEARCH ».
