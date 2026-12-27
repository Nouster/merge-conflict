---
mot: CHR
titre: CHR
niveau: 2
voir_aussi: [ASCII, CONCAT, LENGTH]
docs:
  - titre: Documentation SQLite – fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html
defis:
  - affirmation: "« Le nom de la fonction est `CHR` dans SQLite. »"
    reponse: faux
    explication: "SQLite l'appelle char(), pas CHR."
    phrase: "SQLite l'appelle `char()`, et non `CHR`."
  - affirmation: "« `ASCII` fait l'inverse de `CHR` : il donne le code d'un caractère. »"
    reponse: vrai
    explication: "CHR va du code vers le caractère, ASCII du caractère vers le code."
    phrase: "`ASCII` fait l'inverse de `CHR` : il donne le code d'un caractère."
---

## Définition

**`CHR`** renvoie le caractère correspondant à un **code numérique**. Le nom varie selon le SGBD : `CHR` en PostgreSQL et Oracle, `CHAR` en MySQL et SQL Server. SQLite l'appelle `char()`, et non `CHR`.

## Analogie

Une table de codes d'un vieux télégraphe : on envoie un numéro, on reçoit la lettre correspondante.

## En pratique

```sql
SELECT char(72, 105) AS mot;  -- 'Hi' : 72 correspond à H, 105 à i
```

## Pièges courants

- SQLite l'appelle `char()`, et non `CHR`.
- Les codes au-delà de 127 dépendent de l'encodage : ASCII ne couvre que 0 à 127.

## À retenir

- `ASCII` fait l'inverse de `CHR` : il donne le code d'un caractère.
- Le nom change selon le SGBD : `CHR`, `CHAR` ou `char()`.
- Pour des caractères accentués, vérifier l'encodage de la base.
