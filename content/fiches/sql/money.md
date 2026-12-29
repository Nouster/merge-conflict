---
mot: MONEY
titre: money
niveau: 2
voir_aussi: []
docs:
- titre: Documentation money
  url: https://www.postgresql.org/docs/current/datatype-money.html
defis:
- affirmation: Le type money ne garde pas la devise du montant.
  reponse: vrai
  explication: La devise se range dans une autre colonne.
  phrase: La devise se range dans une autre colonne.
- affirmation: Une colonne money retient la devise de chaque montant saisi.
  reponse: faux
  explication: Il ne stocke qu'un nombre.
  phrase: 'Croire qu''il mémorise la devise : il ne stocke qu''un nombre.'
---

## Définition

Type de PostgreSQL et SQL Server pour des **montants à précision fixe**. Il évite les approximations des nombres flottants.

## Analogie

Une caisse enregistreuse qui compte au centime près.

## En pratique

```text
-- PostgreSQL
CREATE TABLE facture (total money);  -- montant
INSERT INTO facture VALUES (12.34);
SELECT total FROM facture;
```

## Pièges courants

- Croire qu'il mémorise la devise : il ne stocke qu'un nombre.
- Ignorer la locale : l'affichage et la saisie en dépendent.

## À retenir

- La devise se range dans une autre colonne.
- numeric est une alternative portable.
