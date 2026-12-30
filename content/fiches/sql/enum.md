---
mot: ENUM
titre: ENUM
niveau: 1
voir_aussi: []
docs:
- titre: Documentation ENUM
  url: https://www.postgresql.org/docs/current/datatype-enum.html
defis:
- affirmation: Une colonne ENUM refuse une valeur absente de la liste.
  reponse: vrai
  explication: Seules les valeurs listées sont admises.
  phrase: Seules les valeurs listées sont admises.
- affirmation: Dans PostgreSQL, une simple commande suffit à retirer une valeur d'un type ENUM.
  reponse: faux
  explication: Préférer une table de référence.
  phrase: 'L''utiliser pour une liste qui change souvent : préférer une table de référence.'
---

## Définition

Type dont les valeurs sont **limitées à une liste définie à l'avance**. La base refuse ainsi les fautes de frappe et les états inconnus.

## Analogie

Les tailles d'un magasin de vêtements : S, M ou L, rien d'autre.

## En pratique

```text
-- PostgreSQL
CREATE TYPE statut AS ENUM ('neuf', 'payé');  -- liste fermée
CREATE TABLE commande (
  id int,
  etat statut
);
```

## Pièges courants

- L'utiliser pour une liste qui change souvent : préférer une table de référence.
- Croire qu'on retire une valeur aisément : PostgreSQL oblige à recréer le type.

## À retenir

- Seules les valeurs listées sont admises.
- Ajouter une valeur est plus simple qu'en retirer une.
