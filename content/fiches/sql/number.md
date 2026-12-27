---
mot: NUMBER
titre: NUMBER
niveau: 1
voir_aussi: [DECIMAL, NUMERIC, ORACLE]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "`NUMBER` est un type de MySQL et de PostgreSQL."
    reponse: faux
    explication: "NUMBER est le type numérique d'Oracle ; MySQL utilise DECIMAL, PostgreSQL NUMERIC."
    phrase: "Les types changent d'un SGBD à l'autre."
  - affirmation: "Dans SQLite, `NUMBER(8,2)` est accepté, mais la précision n'est pas imposée."
    reponse: vrai
    explication: "SQLite accepte presque tous les noms de type et ignore la précision indiquée."
    phrase: "Croire que SQLite contrôle la précision de `NUMBER(8,2)` : il ne la contrôle pas."
---

## Définition

**`NUMBER(p, s)`** est le type numérique d'**Oracle**, entier ou à virgule, avec `p` chiffres au total et `s` après la virgule.

## Analogie

Un tableau de bord qui affiche tous les nombres dans une même case : il faut préciser la taille de la case pour qu'ils tiennent.

## En pratique

```sql
CREATE TABLE produit (id NUMBER(10) PRIMARY KEY, prix NUMBER(8,2));
INSERT INTO produit VALUES (1, 19.90);

SELECT id, prix FROM produit;
```

## Pièges courants

- Copier un schéma Oracle vers PostgreSQL ou MySQL sans adapter le type : il faut `NUMERIC` ou `DECIMAL`.
- Croire que SQLite contrôle la précision de `NUMBER(8,2)` : il ne la contrôle pas.

## À retenir

- `NUMBER` est un type Oracle.
- Les types changent d'un SGBD à l'autre.
- Préférer `DECIMAL` ou `NUMERIC` pour un code portable.
