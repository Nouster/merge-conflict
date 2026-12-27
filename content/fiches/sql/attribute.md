---
mot: ATTRIBUTE
titre: ATTRIBUTE
niveau: 2
voir_aussi: [ENTITY, TUPLE, COLUMN]
docs:
  - titre: Documentation PostgreSQL – CREATE TABLE
    url: https://www.postgresql.org/docs/current/sql-createtable.html
defis:
  - affirmation: "« Un attribut est une ligne de la table. »"
    reponse: faux
    explication: "Une ligne s'appelle un tuple ; l'attribut est la colonne."
    phrase: "Un attribut est une colonne, pas une ligne."
  - affirmation: "« La table décrit une entité, et ses attributs sont ses colonnes. »"
    reponse: vrai
    explication: "C'est la correspondance entre le modèle relationnel et la table."
    phrase: "La table décrit une entité, et ses attributs sont ses colonnes."
---

## Définition

En **modèle relationnel**, un **attribut** est une caractéristique d'une entité : il devient une **colonne** de la table. Chaque attribut porte un nom unique dans sa table et un type de données.

## Analogie

La fiche d'un élève : « nom », « classe », « date de naissance » sont les rubriques de la fiche, et chaque élève y reçoit une valeur.

## En pratique

```sql
CREATE TABLE eleve (
  id INTEGER PRIMARY KEY,  -- attribut
  nom TEXT,                -- attribut
  classe TEXT              -- attribut
);
```

## Pièges courants

- Un attribut est une colonne, pas une ligne. Une ligne s'appelle un tuple.
- Ne pas confondre avec un attribut XML ou HTML, qui n'a rien à voir avec une table.

## À retenir

- La table décrit une entité, et ses attributs sont ses colonnes.
- Chaque attribut a un nom unique dans sa table et un type.
- « Colonne » est le terme courant en SQL ; « attribut » vient du modèle relationnel.
