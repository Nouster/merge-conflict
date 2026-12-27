---
mot: "TRUE"
titre: "TRUE"
niveau: 1
voir_aussi: [BOOLEAN, "NULL", WHERE]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "`'TRUE'` entre apostrophes est la même chose que `TRUE`."
    reponse: faux
    explication: "Entre apostrophes, c'est un texte ; TRUE sans apostrophes est la valeur logique."
    phrase: "`TRUE` est la valeur vraie, sans apostrophes."
  - affirmation: "`WHERE` ne garde que les lignes dont la condition vaut vrai."
    reponse: vrai
    explication: "Une condition fausse ou inconnue (NULL) ne garde pas la ligne."
    phrase: "`WHERE` ne garde que les lignes où la condition est vraie."
---

## Définition

**`TRUE`** (vrai) est la valeur logique opposée à `FALSE`. Dans SQLite, depuis la version 3.23, `TRUE` vaut 1 et `FALSE` vaut 0.

## Analogie

C'est le feu vert : il laisse passer. Le feu rouge (`FALSE`) bloque, et un feu éteint (`NULL`) n'autorise rien non plus.

## En pratique

```sql
CREATE TABLE tache (id INTEGER PRIMARY KEY, faite BOOLEAN NOT NULL DEFAULT FALSE);
INSERT INTO tache (id, faite) VALUES (1, TRUE), (2, FALSE);

SELECT id
FROM tache
WHERE faite = TRUE;
```

## Pièges courants

- Écrire `'TRUE'` entre apostrophes : c'est un texte, qui ne vaut pas la valeur vraie.
- Croire que `NULL` est faux : c'est une valeur inconnue, et `WHERE` ne la garde pas non plus.

## À retenir

- `TRUE` est la valeur vraie, sans apostrophes.
- `WHERE` ne garde que les lignes où la condition est vraie.
- Dans SQLite, `TRUE` vaut 1.
