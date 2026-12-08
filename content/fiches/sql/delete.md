---
mot: DELETE
titre: DELETE
niveau: 1
voir_aussi: [WHERE, UPDATE, ETRANGERE]
docs:
  - titre: Documentation PostgreSQL – DELETE
    url: https://www.postgresql.org/docs/current/sql-delete.html
defis:
  - affirmation: "Un `DELETE` sans `WHERE` supprime toutes les lignes."
    reponse: vrai
    explication: "Vérifier d'abord avec un `SELECT`."
    phrase: "Vérifier avec un `SELECT` avant."
  - affirmation: "Les clés étrangères n'ont aucun effet sur un `DELETE`."
    reponse: faux
    explication: "Elles peuvent le bloquer ou le propager."
    phrase: "Ignorer les clés étrangères qui bloquent ou propagent la suppression."
---

## Définition

**`DELETE FROM`** supprime des lignes. Comme pour `UPDATE`, le `WHERE` décide lesquelles : **sans `WHERE`, la table est vidée**. Si d'autres tables référencent ces lignes (clé étrangère), la suppression peut être refusée ou propagée (`ON DELETE CASCADE`).

## Analogie

Passer des documents au broyeur : on vérifie deux fois la pile avant d'appuyer sur le bouton.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

DELETE FROM client WHERE id = 3;
SELECT count(*) FROM client;     -- 2
```

## Pièges courants

- Oublier le `WHERE`.
- Supprimer physiquement des données qu'on devra garder (historique, obligations légales) : préférer une colonne « archivé ».
- Ignorer les clés étrangères qui bloquent ou propagent la suppression.

## À retenir

- `DELETE FROM table WHERE …`.
- Vérifier avec un `SELECT` avant.
- Penser aux clés étrangères.
