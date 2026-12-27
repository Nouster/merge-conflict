---
mot: CONCAT
titre: CONCAT
niveau: 2
voir_aussi: [SUBSTR, LENGTH]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "Avec `CONCAT` de PostgreSQL, un `NULL` fait toujours renvoyer `NULL`."
    reponse: faux
    explication: "PostgreSQL ignore les `NULL` dans `CONCAT` ; c'est l'opérateur `||` qui renvoie `NULL`."
    phrase: "Attention au `NULL` : `||` renvoie `NULL` dès qu'un morceau vaut `NULL`, il faut alors `COALESCE`."
  - affirmation: "`||` colle deux textes dans SQLite et PostgreSQL."
    reponse: vrai
    explication: "C'est l'opérateur de concaténation de ces deux bases."
    phrase: "`||` colle deux textes dans SQLite et PostgreSQL."
---

## Définition

**`CONCAT`** colle plusieurs textes bout à bout. Dans SQLite et PostgreSQL, on peut aussi utiliser l'opérateur `||`, dont le comportement avec les `NULL` diffère de `CONCAT`.

## Analogie

Coller des étiquettes les unes après les autres pour former une seule ligne de texte.

## En pratique

```sql
CREATE TABLE personne (prenom TEXT, nom TEXT);
INSERT INTO personne VALUES ('Ada', 'Lovelace'), ('Alan', NULL);

SELECT prenom || ' ' || nom AS complet
FROM personne;  -- pour Alan : NULL
```

## Pièges courants

- Attention au `NULL` : `||` renvoie `NULL` dès qu'un morceau vaut `NULL`, il faut alors `COALESCE`.
- Dans MySQL, `||` est un OU logique par défaut, et la concaténation se fait avec `CONCAT`.

## À retenir

- `||` colle deux textes dans SQLite et PostgreSQL.
- `CONCAT` ignore parfois les `NULL` : vérifier la base utilisée.
