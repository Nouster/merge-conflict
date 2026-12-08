---
mot: COALESCE
titre: COALESCE
niveau: 3
voir_aussi: ["NULL", SELECT, AGREGAT]
docs:
  - titre: Documentation PostgreSQL – COALESCE
    url: https://www.postgresql.org/docs/current/functions-conditional.html#FUNCTIONS-COALESCE-NVL-IFNULL
defis:
  - affirmation: "`NULL = NULL` n'est pas vrai en SQL."
    reponse: vrai
    explication: "Il faut `IS NULL`."
    phrase: "Croire que `NULL = NULL` est vrai : il faut `IS NULL`, ou `COALESCE` pour comparer."
  - affirmation: "`COALESCE` n'accepte que deux arguments."
    reponse: faux
    explication: "Autant d'arguments qu'on veut."
    phrase: "Autant d'arguments qu'on veut."
---

## Définition

**`COALESCE(a, b, c)`** renvoie la **première valeur non NULL** de sa liste. On s'en sert pour remplacer un `NULL` par une valeur par défaut, ou choisir le premier moyen de contact disponible.

## Analogie

Appeler le portable, sinon le fixe, sinon laisser un mot : on s'arrête au premier qui répond.

## En pratique

```sql
CREATE TABLE contact (nom TEXT, telephone TEXT, email TEXT);
INSERT INTO contact VALUES ('Ada', NULL, 'ada@exemple.fr'), ('Alan', NULL, NULL);

SELECT nom, COALESCE(telephone, email, 'inconnu') AS joindre FROM contact;
-- Ada | ada@exemple.fr
-- Alan | inconnu
```

## Pièges courants

- Remplacer les `NULL` par 0 avant un `AVG` : la moyenne change de sens.
- Croire que `NULL = NULL` est vrai : il faut `IS NULL`, ou `COALESCE` pour comparer.

## À retenir

- La première valeur non NULL.
- Une valeur par défaut à la lecture.
- Autant d'arguments qu'on veut.
