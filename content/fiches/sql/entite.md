---
mot: ENTITE
titre: Entité
niveau: 2
voir_aussi: [PROPRIETE, MCD, CARDINALITE]
docs:
  - titre: Wikipédia – Modèle entité-association
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_entit%C3%A9-association
defis:
  - affirmation: "Une entité correspond en général à une colonne."
    reponse: faux
    explication: "Elle devient une table ; ses propriétés deviennent des colonnes."
    phrase: "Une entité devient une table."
  - affirmation: "Client, Produit et Commande sont des entités typiques d'une boutique."
    reponse: vrai
    explication: "Ce sont des « choses » que le métier décrit."
    phrase: "Une entité est une « chose » que le métier décrit."
---

## Définition

Une **entité** est une « chose » du métier qu'on veut décrire : un client, un produit, une commande. Dans un modèle, elle a des **propriétés** ; dans la base, elle devient une **table**.

## Analogie

Les personnages d'une pièce de théâtre : chacun a son nom, son rôle, ses répliques.

## En pratique

```sql
-- Entité « Client » avec trois propriétés
CREATE TABLE client (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  email TEXT UNIQUE
);
```

## Pièges courants

- Faire d'une simple valeur une entité (la couleur d'un produit, s'il n'y a rien d'autre à en dire).
- Mélanger deux entités dans une même table.

## À retenir

- Une entité devient une table.
- Une entité est une « chose » que le métier décrit.
