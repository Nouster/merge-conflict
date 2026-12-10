---
mot: CONCATENATION
titre: Concaténation
niveau: 2
voir_aussi: [TEXTE, "NULL", ALIAS]
docs:
  - titre: Documentation SQLite – Opérateurs
    url: https://www.sqlite.org/lang_expr.html#operators
defis:
  - affirmation: "En SQL, on assemble deux textes avec `+`."
    reponse: faux
    explication: "Avec `||` ; `+` additionne des nombres."
    phrase: "En SQL, on assemble des textes avec `||`."
  - affirmation: "Si un morceau vaut `NULL`, toute la concaténation avec `||` vaut `NULL`."
    reponse: vrai
    explication: "`COALESCE` évite ce trou."
    phrase: "Oublier les `NULL` : un seul morceau vide et tout le résultat vaut `NULL`."
---

## Définition

La **concaténation** colle des textes bout à bout. En SQL, l'opérateur est **`||`** : `prenom || ' ' || nom`.

## Analogie

Accrocher des wagons : chaque texte s'ajoute au bout du précédent.

## En pratique

```sql
CREATE TABLE client (prenom TEXT, nom TEXT);
INSERT INTO client VALUES ('Ada', 'Lovelace'), ('Alan', NULL);
SELECT prenom || ' ' || nom FROM client;                  -- Ada Lovelace, puis NULL
SELECT prenom || ' ' || COALESCE(nom, '') FROM client;    -- Ada Lovelace, Alan
```

## Pièges courants

- Oublier les `NULL` : un seul morceau vide et tout le résultat vaut `NULL`.
- Utiliser `+` comme en Java : SQL essaie d'additionner des nombres.

## À retenir

- En SQL, on assemble des textes avec `||`.
- Un `NULL` dans une concaténation donne `NULL`.
