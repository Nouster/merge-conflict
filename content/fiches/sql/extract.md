---
mot: EXTRACT
titre: EXTRACT
niveau: 2
voir_aussi: [AGE, DATE]
docs:
  - titre: Documentation PostgreSQL – fonctions de date et d'heure
    url: https://www.postgresql.org/docs/current/functions-datetime.html
defis:
  - affirmation: "EXTRACT fonctionne dans SQLite comme dans PostgreSQL."
    reponse: faux
    explication: "SQLite n'a pas EXTRACT : on y utilise strftime."
    phrase: "Croire qu'EXTRACT existe partout : SQLite ne le propose pas, on y utilise `strftime`."
  - affirmation: "EXTRACT(YEAR FROM date) donne l'année sous forme de nombre."
    reponse: vrai
    explication: "Le résultat est un nombre, qu'on peut comparer et trier."
    phrase: "`EXTRACT(YEAR FROM date)` donne l'année sous forme de nombre."
---

## Définition

**`EXTRACT`** tire une partie d'une date ou d'un intervalle, comme l'année, le mois ou le jour : `EXTRACT(YEAR FROM date)`. Il vient du standard SQL, mais tous les moteurs ne le proposent pas.

## Analogie

Lire seulement l'année sur une date de naissance, sans recopier le reste de la date.

## En pratique

```text
-- PostgreSQL (MySQL accepte la même syntaxe)
SELECT EXTRACT(YEAR FROM date_commande) AS annee
FROM commande;
```

## Pièges courants

- Croire qu'EXTRACT existe partout : SQLite ne le propose pas, on y utilise `strftime`.
- Oublier que le résultat est un nombre, pas une date : on peut le comparer et le trier comme un nombre.

## À retenir

- `EXTRACT(YEAR FROM date)` donne l'année sous forme de nombre.
- `EXTRACT` accepte aussi `MONTH`, `DAY` et d'autres champs.
- Pour une date complète, on garde la colonne d'origine.
