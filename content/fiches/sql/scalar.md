---
mot: SCALAR
titre: Sous-requête scalaire
niveau: 3
voir_aussi: [CORRELATED, JOIN, "NULL"]
docs:
  - titre: Documentation PostgreSQL – Expressions
    url: https://www.postgresql.org/docs/current/sql-expressions.html
defis:
  - affirmation: "Une sous-requête qui ne renvoie aucune ligne donne zéro."
    reponse: faux
    explication: "Elle renvoie NULL, pas zéro."
    phrase: "Oublier qu'elle renvoie NULL si aucune ligne : la valeur est NULL, pas zéro."
  - affirmation: "Une sous-requête scalaire doit renvoyer une seule valeur ; si elle en renvoie plusieurs, PostgreSQL échoue."
    reponse: vrai
    explication: "Pour plusieurs lignes, il faut IN ou une jointure."
    phrase: "Plusieurs lignes : utiliser IN ou un JOIN."
---

## Définition

Une **sous-requête scalaire** renvoie **une seule valeur** : une ligne, une colonne. Si elle renvoie plusieurs lignes, PostgreSQL échoue avec une erreur.

## Analogie

Demander le prix d'un produit précis : on attend une seule réponse. Si le guichetier en donne trois, la question était mal posée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE cmd (id INTEGER PRIMARY KEY, client_id INTEGER, total REAL);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO cmd VALUES (10, 1, 30.0), (11, 1, 12.5), (12, 2, 8.0);

SELECT nom,
       (SELECT SUM(total) FROM cmd WHERE cmd.client_id = client.id) AS depense
FROM client;
```

## Pièges courants

- Oublier qu'elle renvoie NULL si aucune ligne : la valeur est NULL, pas zéro.
- Une sous-requête qui renvoie plusieurs lignes dans une comparaison : PostgreSQL renvoie « more than one row returned ».

## À retenir

- Scalaire = une seule valeur.
- Plusieurs lignes : utiliser IN ou un JOIN.
- Aucune ligne donne NULL.
