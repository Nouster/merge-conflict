---
mot: ESCAPE
titre: ESCAPE
niveau: 2
voir_aussi: [LIKE, WILDCARD]
docs:
  - titre: Documentation PostgreSQL – correspondance de motifs LIKE
    url: https://www.postgresql.org/docs/current/functions-matching.html
defis:
  - affirmation: "Sans ESCAPE, un % cherché dans LIKE est toujours pris littéralement."
    reponse: faux
    explication: "Le % reste un joker : il faut l'échapper pour le chercher tel quel."
    phrase: "Oublier que `%` et `_` sont des jokers : chercher « 50% » sans `ESCAPE` trouve aussi « 500 » et « 50 cents »."
  - affirmation: "ESCAPE désigne le caractère qui neutralise un joker dans LIKE."
    reponse: vrai
    explication: "Le caractère choisi précède le joker pour le rendre ordinaire."
    phrase: "`ESCAPE` désigne le caractère qui neutralise un joker."
---

## Définition

**`ESCAPE`** désigne le caractère qui neutralise un joker (`%` ou `_`) dans `LIKE`, pour qu'il soit cherché tel quel. Sans lui, un `%` dans le motif reste un joker qui accepte n'importe quelle suite de caractères.

## Analogie

Mettre des guillemets autour d'un mot dans une phrase pour dire qu'il est cité, et non employé.

## En pratique

```sql
CREATE TABLE article (titre TEXT);
INSERT INTO article VALUES ('Remise de 50% cet été'), ('Remise de 5 euros'), ('Promo 50 cents');

SELECT titre
FROM article
WHERE titre LIKE '%50!%%' ESCAPE '!';
```

## Pièges courants

- Oublier que `%` et `_` sont des jokers : chercher « 50% » sans `ESCAPE` trouve aussi « 500 » et « 50 cents ».
- Croire que le caractère d'échappement est le même partout : PostgreSQL prend l'antislash par défaut, SQLite n'en a aucun.

## À retenir

- `ESCAPE` désigne le caractère qui neutralise un joker.
- Le caractère d'échappement suit le joker qu'il protège.
- Sans caractère d'échappement, un joker reste un joker.
