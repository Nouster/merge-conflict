---
mot: TRIGGER
titre: Trigger (déclencheur)
niveau: 3
voir_aussi: [PROCEDURE, TRANSACTION, CONTRAINTE]
docs:
  - titre: Documentation PostgreSQL – CREATE TRIGGER
    url: https://www.postgresql.org/docs/current/sql-createtrigger.html
defis:
  - affirmation: "Un trigger ne ralentit pas les écritures sur la table."
    reponse: faux
    explication: "Il s'exécute à chaque écriture."
    phrase: "Oublier qu'un trigger ralentit chaque écriture sur la table."
  - affirmation: "Un trigger est invisible quand on lit le code Java."
    reponse: vrai
    explication: "D'où l'importance de le documenter."
    phrase: "À documenter : il est invisible côté application."
---

## Définition

Un **trigger** (déclencheur) est du code que la base exécute **automatiquement** quand un événement se produit sur une table : `BEFORE` ou `AFTER` un `INSERT`, `UPDATE` ou `DELETE`. On s'en sert pour un journal d'audit, une valeur calculée ou une règle difficile à exprimer en contrainte.

## Analogie

Une porte automatique : personne n'appuie sur un bouton, elle s'ouvre dès que quelqu'un s'approche.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, stock INTEGER);
CREATE TABLE commande (id INTEGER PRIMARY KEY, produit_id INTEGER, quantite INTEGER);
CREATE TRIGGER maj_stock AFTER INSERT ON commande
BEGIN
    UPDATE produit SET stock = stock - NEW.quantite WHERE id = NEW.produit_id;
END;
INSERT INTO produit VALUES (1, 10);
INSERT INTO commande VALUES (100, 1, 3);
SELECT stock FROM produit WHERE id = 1;      -- 7
```

## Pièges courants

- Cacher de la logique métier importante dans des triggers : personne ne la voit en lisant le code Java.
- Écrire des triggers qui en déclenchent d'autres en cascade.
- Oublier qu'un trigger ralentit chaque écriture sur la table.

## À retenir

- Code lancé automatiquement par la base sur un événement.
- Bien pour l'audit et les valeurs dérivées.
- À documenter : il est invisible côté application.
