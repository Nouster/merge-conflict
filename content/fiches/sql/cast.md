---
mot: CAST
titre: CAST
niveau: 2
voir_aussi: [TYPE, CASE]
docs:
  - titre: Documentation SQLite – Expression CAST
    url: https://www.sqlite.org/lang_expr.html#castexpr
defis:
  - affirmation: "`CAST('3,5' AS REAL)` donne 3,5."
    reponse: faux
    explication: "SQL attend un point : la virgule arrête la lecture, on obtient 3."
    phrase: "Convertir un texte avec une virgule décimale : seule la partie avant la virgule est lue."
  - affirmation: "`CAST(x AS TEXT)` convertit un nombre en texte."
    reponse: vrai
    explication: "Pour l'assembler à d'autres textes, par exemple."
    phrase: "`CAST(x AS TEXT)` convertit un nombre en texte."
---

## Définition

**`CAST(valeur AS type)`** convertit une valeur dans un autre **type** : texte vers nombre, nombre vers texte, réel vers entier.

## Analogie

Changer des euros en dollars : la valeur change de forme pour entrer dans un autre système.

## En pratique

```sql
SELECT CAST('42' AS INTEGER) + 1;   -- 43
SELECT CAST(3.9 AS INTEGER);        -- 3 : la partie décimale est coupée
SELECT CAST('3,5' AS REAL);         -- 3.0 : la virgule n'est pas lue
```

## Pièges courants

- Convertir un texte avec une virgule décimale : seule la partie avant la virgule est lue.
- Croire que `CAST(3.9 AS INTEGER)` arrondit : il coupe.

## À retenir

- `CAST(x AS TEXT)` convertit un nombre en texte.
- La conversion en entier coupe les décimales.
