---
mot: NVL
titre: NVL
niveau: 2
voir_aussi: [COALESCE, IFNULL, "NULL"]
docs:
  - titre: Documentation Oracle – NVL
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL.html
defis:
  - affirmation: "`NVL` est une fonction standard reconnue par toutes les bases."
    reponse: faux
    explication: "C'est une fonction Oracle ; `COALESCE` est la forme standard."
    phrase: "Fonction Oracle à deux arguments qui remplace un NULL."
  - affirmation: "`COALESCE` peut remplacer `NVL` dans la plupart des bases."
    reponse: vrai
    explication: "Elle accepte plusieurs arguments, donc elle couvre le cas à deux."
    phrase: "`COALESCE` accepte plusieurs arguments."
---

## Définition

**`NVL`** est une fonction d'Oracle à deux arguments : si le premier vaut `NULL`, elle renvoie le second. Elle sert à remplacer une valeur absente par une valeur par défaut.

## Analogie

C'est un marque-page de secours : si la page n'est pas là, on prend l'autre. L'analogie ne montre pas que `NULL` n'est pas une valeur vide, mais une absence.

## En pratique

```text
-- Oracle
SELECT NVL(ville, 'inconnue') FROM client;

-- Équivalent standard, dans la plupart des bases
SELECT COALESCE(ville, 'inconnue') FROM client;
```

## Pièges courants

- Écrire `NVL` dans un code destiné à PostgreSQL ou MySQL : cela ne fonctionne pas.
- Croire que `NULL` et chaîne vide sont la même chose : `NVL` ne remplace que `NULL`.

## À retenir

- `NVL(a, b)` : `b` si `a` est `NULL`.
- `COALESCE` est la version standard, avec plusieurs arguments.
- Propre à Oracle.
- Fonction Oracle à deux arguments qui remplace un NULL.
- `COALESCE` accepte plusieurs arguments.
