---
mot: ELSE
titre: ELSE
niveau: 2
voir_aussi: [CASE, THEN, COALESCE]
docs:
  - titre: Documentation PostgreSQL – Expressions conditionnelles
    url: https://www.postgresql.org/docs/current/functions-conditional.html
defis:
  - affirmation: "`ELSE` est obligatoire dans un `CASE`."
    reponse: faux
    explication: "Sans `ELSE`, le résultat est `NULL` quand aucune condition n'est vraie."
    phrase: "Sans `ELSE`, le résultat est `NULL`."
  - affirmation: "Si aucune condition n'est vraie et qu'il n'y a pas de `ELSE`, le résultat est `NULL`."
    reponse: vrai
    explication: "C'est la valeur par défaut d'un `CASE`."
    phrase: "Sans `ELSE`, le résultat est `NULL`."
---

## Définition

**`ELSE`** donne la branche choisie quand aucune condition de `CASE` n'est vraie. Sans lui, le résultat est `NULL` dans ce cas.

## Analogie

C'est la réponse « sinon » d'une liste de consignes : si aucune règle ne s'applique, on fait ce qui est prévu par défaut. Sans cette consigne, on ne sait pas quoi faire.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, stock INTEGER);
INSERT INTO produit VALUES ('Pain', 0), ('Lait', 4), ('Miel', 12);

SELECT nom,
  CASE WHEN stock = 0 THEN 'épuisé'
       WHEN stock < 5 THEN 'bientôt'
       ELSE 'en stock'   -- branche par défaut
  END AS etat
FROM produit;
```

## Pièges courants

- Oublier le `ELSE` : les cas non prévus donnent `NULL` sans erreur.
- Mettre la condition la plus large en premier : les conditions suivantes ne sont plus lues.

## À retenir

- `ELSE` = la branche par défaut de `CASE`.
- Sans `ELSE`, le résultat est `NULL`.
- Les conditions sont lues dans l'ordre.
