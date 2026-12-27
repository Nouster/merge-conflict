---
mot: SEPARATOR
titre: SEPARATOR
niveau: 1
voir_aussi: ["AGGREGATE", "CSV", "ECHAPPEMENT"]
docs:
  - titre: "Documentation SQLite – Fonctions d’agrégat"
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "Le séparateur est le caractère placé entre deux valeurs regroupées."
    reponse: vrai
    explication: "Il sert à coller les valeurs proprement."
    phrase: "Le séparateur sépare les valeurs."
  - affirmation: "L’ordre des valeurs de `group_concat` est toujours garanti."
    reponse: faux
    explication: "Il n’est pas garanti dans SQLite ; il faut le forcer."
    phrase: "Mettre un séparateur qui apparaît dans les données (par exemple une virgule dans un CSV) : les valeurs se mélangent."
---

## Définition

Un **séparateur** est le caractère qui sépare les valeurs regroupées : `group_concat(nom, ' ; ')` dans SQLite, `string_agg(nom, ', ')` dans PostgreSQL.

## Analogie

Les virgules dans une liste de courses : elles séparent les articles pour qu’on les lise d’un coup.

## En pratique

```sql
CREATE TABLE tag (article INTEGER, nom TEXT);
INSERT INTO tag VALUES (1, 'sql'), (1, 'base'), (2, 'java');

SELECT article, group_concat(nom, ' ; ') AS tags
FROM tag
GROUP BY article;
```

## Pièges courants

- Mettre un séparateur qui apparaît dans les données (par exemple une virgule dans un CSV) : les valeurs se mélangent.
- Compter sur l’ordre des valeurs regroupées sans le forcer.

## À retenir

- Le séparateur sépare les valeurs.
- Choisir un caractère absent des données.
- L’ordre des valeurs n’est pas garanti.
