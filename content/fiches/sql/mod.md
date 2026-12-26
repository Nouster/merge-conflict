---
mot: MOD
titre: MOD
niveau: 2
voir_aussi: [CEIL]
docs:
  - titre: Documentation PostgreSQL – fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "Le reste de 17 divisé par 5 est 3."
    reponse: faux
    explication: "17 = 3 × 5 + 2 : le reste est 2, le quotient est 3."
    phrase: "Confondre le reste et le quotient : `17 % 5` vaut 2, pas 3."
  - affirmation: "`a % b` donne le reste de la division entière de a par b."
    reponse: vrai
    explication: "C'est l'opérateur de reste, présent dans SQLite et PostgreSQL."
    phrase: "`a % b` donne le reste de la division entière de a par b."
---

## Définition

**`MOD`** donne le reste d'une division entière : `MOD(17, 5)` vaut 2. L'opérateur `%` fait le même calcul dans SQLite et PostgreSQL, et MySQL accepte les deux écritures.

## Analogie

Les minutes restantes après avoir compté les heures pleines : 75 minutes font 1 heure et 15 minutes, le reste est 15.

## En pratique

```sql
CREATE TABLE trajet (minutes INTEGER);
INSERT INTO trajet VALUES (75), (120);

SELECT minutes,
       minutes % 60 AS reste_minutes
FROM trajet;
```

## Pièges courants

- Confondre le reste et le quotient : `17 % 5` vaut 2, pas 3.
- Croire que le reste est toujours positif : `-17 % 5` vaut -2 dans SQLite et PostgreSQL.

## À retenir

- `a % b` donne le reste de la division entière de a par b.
- `MOD(a, b)` existe dans MySQL et PostgreSQL.
- Le reste d'un nombre pair par 2 vaut 0.
