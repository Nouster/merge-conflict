---
mot: BATCH
titre: BATCH
niveau: 1
voir_aussi: [TRANSACTION, INSERT, COMMIT]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Un lot est toujours annulé en entier si une de ses commandes échoue."
    reponse: faux
    explication: "Sans transaction, chaque ordre est validé seul."
    phrase: "mais ne garantit rien à lui seul"
  - affirmation: "Envelopper le lot dans BEGIN et COMMIT le rend tout-ou-rien."
    reponse: vrai
    explication: "Une transaction garde ou annule l'ensemble des ordres."
    phrase: "c'est la transaction qui fixe ce qui est validé ou annulé"
---

## Définition

Un **batch** est un lot d'opérations SQL envoyées ensemble, au lieu d'une par une. Il réduit les allers-retours avec la base, mais ne garantit rien à lui seul : c'est la transaction qui fixe ce qui est validé ou annulé.

## Analogie

Une liste de courses remise d'un coup au commerçant : il la traite en une fois, mais s'il manque un article, cela ne change rien à ce qu'il a déjà mis dans le sac, sauf si vous lui avez demandé de tout reprendre.

## En pratique

```sql
CREATE TABLE stock (id INTEGER PRIMARY KEY, produit TEXT, quantite INTEGER);

BEGIN;
INSERT INTO stock (produit, quantite) VALUES ('stylo', 10);
INSERT INTO stock (produit, quantite) VALUES ('cahier', 4);
COMMIT;

SELECT produit, quantite FROM stock ORDER BY produit;
```

## Pièges courants

- Croire qu'un lot est annulé en entier sans `BEGIN` ni `COMMIT`.
- Envoyer des milliers d'ordres sans transaction : la base valide chacun séparément.

## À retenir

- Un lot regroupe plusieurs ordres.
- Pour le rendre tout-ou-rien, utiliser une transaction.
