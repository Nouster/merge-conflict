---
mot: CASE
titre: CASE
niveau: 2
voir_aussi: [NULLIF, SUM, CAST]
docs:
  - titre: Documentation SQLite – Expression CASE
    url: https://www.sqlite.org/lang_expr.html#the_case_expression
defis:
  - affirmation: "Sans `ELSE`, une ligne qui ne correspond à aucun `WHEN` provoque une erreur."
    reponse: faux
    explication: "Elle reçoit `NULL`."
    phrase: "Oublier `ELSE` : les lignes non prévues reçoivent `NULL`."
  - affirmation: "Les `WHEN` sont testés dans l'ordre et le premier vrai gagne."
    reponse: vrai
    explication: "Les suivants sont ignorés."
    phrase: "Les `WHEN` sont testés dans l'ordre et le premier vrai gagne."
---

## Définition

**`CASE`** est le « si » de SQL : `CASE WHEN condition THEN valeur ... ELSE autre END`. Il calcule une valeur selon des conditions, ligne par ligne.

## Analogie

Un barème de mentions : 16 et plus « très bien », 14 « bien », 12 « assez bien », sinon rien.

## En pratique

```sql
CREATE TABLE eleve (nom TEXT, note REAL);
INSERT INTO eleve VALUES ('Ada', 17), ('Alan', 13), ('Grace', 9);
SELECT nom,
  CASE WHEN note >= 16 THEN 'très bien'
       WHEN note >= 12 THEN 'assez bien'
       ELSE 'à revoir' END AS mention
FROM eleve;
```

## Pièges courants

- Oublier `ELSE` : les lignes non prévues reçoivent `NULL`.
- Mettre la condition la plus large en premier : les suivantes ne servent plus.

## À retenir

- `CASE WHEN ... THEN ... ELSE ... END` calcule une valeur selon des conditions.
- Les `WHEN` sont testés dans l'ordre et le premier vrai gagne.
