---
mot: MARQUEUR
titre: Marqueur de paramètre
niveau: 3
voir_aussi: [PREPAREE, INJECTION, JDBC]
docs:
  - titre: Documentation SQLite – Paramètres
    url: https://www.sqlite.org/lang_expr.html#parameters
defis:
  - affirmation: "On peut mettre un `?` à la place d'un nom de table."
    reponse: faux
    explication: "Un marqueur ne remplace qu'une valeur."
    phrase: "Un marqueur ne remplace qu'une valeur."
  - affirmation: "En JDBC, les marqueurs `?` sont numérotés à partir de 1."
    reponse: vrai
    explication: "`setString(1, ...)` remplit le premier."
    phrase: "En JDBC, les marqueurs `?` sont numérotés à partir de 1."
---

## Définition

Un **marqueur** est la place réservée d'une **valeur** dans une requête préparée : `?` (numéroté à partir de 1) ou `:nom` selon les outils.

## Analogie

Les pointillés d'un formulaire : « Nom : ……… ». On y écrit, on ne change pas l'intitulé.

## En pratique

```sql
CREATE TABLE client (email TEXT);
INSERT INTO client VALUES ('ada@ex.fr');
-- Dans un programme : SELECT * FROM client WHERE email = ?
-- puis la valeur 'ada@ex.fr' est envoyée à part
SELECT * FROM client WHERE email = 'ada@ex.fr';
```

## Pièges courants

- Vouloir un marqueur pour un nom de table ou de colonne : il faut une liste blanche.
- Se tromper de numéro : les marqueurs JDBC commencent à 1.

## À retenir

- Un marqueur ne remplace qu'une valeur.
- En JDBC, les marqueurs `?` sont numérotés à partir de 1.
