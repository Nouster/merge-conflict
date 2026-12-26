---
mot: RECORD
titre: RECORD
niveau: 1
voir_aussi: [TABLE, TUPLE, WHERE]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "Un record désigne une colonne de table."
    reponse: faux
    explication: "Un record regroupe les valeurs d'un même objet, donc une ligne."
    phrase: "Un enregistrement est une ligne, pas une colonne."
  - affirmation: "Un record est une ligne de table, c'est-à-dire un ensemble de valeurs pour un même objet."
    reponse: vrai
    explication: "Chaque valeur correspond à une colonne de la table."
    phrase: "Un record est une ligne de table, un ensemble de valeurs pour un même objet."
---

## Définition

Un **enregistrement** (*record*, en anglais) rassemble les valeurs d'un même objet dans une table. Dans la pratique, il correspond à une ligne : une valeur par colonne.

## Analogie

Une fiche d'élève : le nom, la classe et la date de naissance vont ensemble, parce qu'ils décrivent le même élève.

## En pratique

```sql
CREATE TABLE film (id INTEGER PRIMARY KEY, titre TEXT, annee INTEGER);
INSERT INTO film (titre, annee) VALUES ('Alien', 1979);
SELECT id, titre, annee FROM film WHERE id = 1;
```

## Pièges courants

- Confondre un enregistrement avec un champ : le champ est une seule valeur, l'enregistrement les regroupe.
- Croire que `record` est un type SQL standard : c'est un terme courant, pas un type partout disponible.

## À retenir

- Un enregistrement est une ligne, pas une colonne.
- Un record est une ligne de table, un ensemble de valeurs pour un même objet.
- Un champ est une seule valeur de colonne.
