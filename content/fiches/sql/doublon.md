---
mot: DOUBLON
titre: Doublon
niveau: 1
voir_aussi: [DISTINCT, UNIQUE, CLE]
docs:
  - titre: Documentation SQLite – SELECT (DISTINCT)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`DISTINCT` supprime les doublons de la table."
    reponse: faux
    explication: "Il ne les retire que du résultat ; la table ne change pas."
    phrase: "Croire que `DISTINCT` nettoie la table : il ne change que le résultat."
  - affirmation: "Une contrainte `UNIQUE` empêche un doublon d'entrer."
    reponse: vrai
    explication: "L'`INSERT` fautif est refusé."
    phrase: "Une contrainte `UNIQUE` empêche un doublon d'entrer."
---

## Définition

Un **doublon** est une valeur ou une ligne présente **deux fois** alors qu'elle devrait être seule : deux clients avec le même e-mail, une commande saisie deux fois.

## Analogie

Deux fiches pour la même personne dans un fichier client : on ne sait plus laquelle mettre à jour.

## En pratique

```sql
CREATE TABLE client (nom TEXT, email TEXT);
INSERT INTO client VALUES ('Ada', 'ada@ex.fr'), ('Ada L.', 'ada@ex.fr');
SELECT email, count(*) FROM client GROUP BY email HAVING count(*) > 1;   -- les doublons
```

## Pièges courants

- Croire que `DISTINCT` nettoie la table : il ne change que le résultat.
- Les traquer après coup au lieu de les empêcher par une contrainte.

## À retenir

- `GROUP BY ... HAVING count(*) > 1` retrouve les doublons.
- Une contrainte `UNIQUE` empêche un doublon d'entrer.
