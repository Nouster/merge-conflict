---
mot: EXPLICIT
titre: EXPLICIT
niveau: 2
voir_aussi: [CAST, IMPLICIT, TYPE]
docs:
  - titre: Documentation SQLite – expressions et CAST
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "« Un `CAST` explicite corrige toujours une valeur invalide. »"
    reponse: faux
    explication: "Une valeur impossible à convertir donne une erreur ou un résultat inattendu."
    phrase: "Un `CAST` explicite ne corrige pas une valeur invalide : il la convertit ou échoue."
  - affirmation: "« `CAST('42' AS INTEGER) + 1` vaut `43`. »"
    reponse: vrai
    explication: "Le texte est converti en entier avant le calcul."
    phrase: "`CAST('42' AS INTEGER) + 1` vaut `43`."
---

## Définition

Une conversion **explicite** est celle que le développeur écrit, avec `CAST(valeur AS type)`. Une conversion **implicite** est faite seule par le moteur, sans qu'on le demande.

## Analogie

Demander un traducteur précis plutôt que de laisser un ami deviner la langue.

## En pratique

```sql
SELECT CAST('42' AS INTEGER) + 1;  -- 43 : le texte devient un entier
```

## Pièges courants

- Un `CAST` explicite ne corrige pas une valeur invalide : il la convertit ou échoue. Dans SQLite, `CAST('abc' AS INTEGER)` donne 0 ; PostgreSQL renvoie une erreur.
- Croire que le résultat d'une conversion implicite est le même partout : il dépend du SGBD.

## À retenir

- `CAST('42' AS INTEGER) + 1` vaut `43`.
- Écrire le `CAST` rend la conversion visible dans le code.
- Une conversion implicite peut changer d'un SGBD à l'autre : mieux vaut l'écrire.
