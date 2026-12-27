---
mot: REINDEX
titre: REINDEX
niveau: 3
voir_aussi: [INDEX, VACUUM]
docs:
  - titre: PostgreSQL – REINDEX
    url: https://www.postgresql.org/docs/current/sql-reindex.html
defis:
  - affirmation: "`REINDEX CONCURRENTLY` évite de bloquer les écritures."
    reponse: vrai
    explication: "Il reconstruit l'index à côté de l'ancien, pendant que les écritures continuent."
    phrase: "Sans CONCURRENTLY, les écritures sur la table sont bloquées pendant le REINDEX."
  - affirmation: "`REINDEX` modifie les colonnes de la table."
    reponse: faux
    explication: "Il ne touche qu'à l'index, jamais aux données de la table."
    phrase: "REINDEX ne reconstruit que l'index, jamais les données."
---

## Définition

**`REINDEX`** reconstruit un index, par exemple quand il a grossi ou s'est dégradé. Dans PostgreSQL, la variante `CONCURRENTLY` le reconstruit sans bloquer les écritures, au prix d'un travail plus long.

## Analogie

Refaire le classeur d'une bibliothèque pendant que les lecteurs continuent d'emprunter, au lieu de fermer la salle.

## En pratique

```text
-- PostgreSQL 12 et plus : sans bloquer les écritures
REINDEX INDEX CONCURRENTLY idx_cmd;
```

## Pièges courants

- Sans `CONCURRENTLY`, les écritures sur la table sont bloquées pendant le REINDEX.
- REINDEX ne reconstruit que l'index, jamais les données de la table.

## À retenir

- `REINDEX` reconstruit un index, il ne touche pas aux données.
- `CONCURRENTLY` évite de bloquer les écritures.
- Un index gonflé peut venir d'un manque de `VACUUM`.
- Sans CONCURRENTLY, les écritures sur la table sont bloquées pendant le REINDEX.
- REINDEX ne reconstruit que l'index, jamais les données.
