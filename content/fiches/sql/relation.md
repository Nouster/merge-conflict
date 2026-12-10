---
mot: RELATION
titre: Relation
niveau: 2
voir_aussi: [TUPLE, RELATIONNEL, TABLE]
docs:
  - titre: Wikipédia – Modèle relationnel
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_relationnel
defis:
  - affirmation: "« Relationnel » vient des liens entre les tables."
    reponse: faux
    explication: "Il vient de « relation », le nom mathématique d'une table."
    phrase: "« Relationnel » vient de relation, le nom mathématique d'une table."
  - affirmation: "Une relation a un nom, des attributs et un ensemble de tuples."
    reponse: vrai
    explication: "Table, colonnes et lignes, en SQL."
    phrase: "Une relation a un nom, des attributs et des tuples."
---

## Définition

En théorie, une **relation** est ce qu'on appelle en SQL une **table** : un nom, des attributs (colonnes) et un ensemble de tuples (lignes). Le modèle **relationnel** d'Edgar F. Codd (1970) tient son nom d'elle.

## Analogie

Un tableau d'élèves : le titre, les intitulés de colonnes, puis une ligne par élève.

## En pratique

```sql
-- La relation Client(id, nom), écrite en SQL
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
```

## Pièges courants

- Dire « relation » pour « lien entre tables » : le sens premier est « table ».
- Croire qu'une table SQL respecte toujours la théorie : elle accepte doublons et ordre.

## À retenir

- « Relationnel » vient de relation, le nom mathématique d'une table.
- Une relation a un nom, des attributs et des tuples.
