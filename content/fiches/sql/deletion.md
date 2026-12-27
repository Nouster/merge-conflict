---
mot: DELETION
titre: DELETION
niveau: 1
voir_aussi: [DELETE, WHERE, UPDATE]
docs:
  - titre: Documentation PostgreSQL – DELETE
    url: https://www.postgresql.org/docs/current/sql-delete.html
defis:
  - affirmation: "DELETE FROM table sans WHERE supprime seulement la dernière ligne."
    reponse: faux
    explication: "Sans WHERE, toutes les lignes sont concernées."
    phrase: "Sans WHERE, DELETE supprime toutes les lignes de la table."
  - affirmation: "Un WHERE limite les lignes supprimées par DELETE."
    reponse: vrai
    explication: "Seules les lignes qui respectent la condition sont retirées."
    phrase: "Un WHERE limite les lignes supprimées par DELETE."
---

## Définition

La **suppression** retire des lignes d'une table, avec `DELETE FROM table WHERE …`. La condition `WHERE` choisit les lignes à retirer.

## Analogie

Un tri de courrier : on jette les lettres qui portent une étiquette précise, pas tout le bac.

## En pratique

```sql
CREATE TABLE panier (id INTEGER PRIMARY KEY, article TEXT);
INSERT INTO panier (article) VALUES ('pain'), ('lait'), ('oeufs');

DELETE FROM panier WHERE article = 'lait';

SELECT article FROM panier ORDER BY article;
```

## Pièges courants

- Oublier le `WHERE` : toutes les lignes disparaissent.
- Supprimer avec un nom qui peut être en double au lieu d'une clé comme `id`.

## À retenir

- Sans WHERE, DELETE supprime toutes les lignes de la table.
- Un WHERE limite les lignes supprimées par DELETE.
- Vérifier le WHERE avec un SELECT avant de supprimer.
