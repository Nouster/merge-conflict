---
mot: BETWEEN
titre: BETWEEN
niveau: 1
voir_aussi: [WHERE, AND, COMPARAISON, DATE]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html#between
defis:
  - affirmation: "`BETWEEN 10 AND 20` exclut 10 et 20."
    reponse: faux
    explication: "Les deux bornes sont comprises."
    phrase: "`BETWEEN` inclut les deux bornes."
  - affirmation: "`BETWEEN 20 AND 10` ne garde aucune ligne."
    reponse: vrai
    explication: "La petite borne doit venir en premier."
    phrase: "Inverser les bornes : `BETWEEN 25 AND 18` ne renvoie rien."
---

## Définition

**`BETWEEN a AND b`** garde les valeurs comprises entre `a` et `b`, **bornes comprises**. C'est un raccourci de `x >= a AND x <= b`.

## Analogie

Une tranche d'âge sur un billet de train : de 12 à 25 ans, les deux âges compris.

## En pratique

```sql
CREATE TABLE eleve (nom TEXT, age INTEGER);
INSERT INTO eleve VALUES ('Ada', 17), ('Alan', 18), ('Grace', 25), ('Linus', 26);
SELECT nom FROM eleve WHERE age BETWEEN 18 AND 25;   -- Alan et Grace
```

## Pièges courants

- Inverser les bornes : `BETWEEN 25 AND 18` ne renvoie rien.
- L'utiliser sur des dates avec heure : `'2026-12-31 10:00'` est après la borne `'2026-12-31'`.

## À retenir

- `BETWEEN` inclut les deux bornes.
- C'est un raccourci de `>=` et `<=`.
