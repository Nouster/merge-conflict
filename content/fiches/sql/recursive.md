---
mot: RECURSIVE
titre: WITH RECURSIVE
niveau: 3
voir_aussi: [WITH, AUTOJOINTURE, LIMIT]
docs:
  - titre: Documentation SQLite – WITH RECURSIVE
    url: https://www.sqlite.org/lang_with.html#recursive_common_table_expressions
defis:
  - affirmation: "Une requête récursive s'arrête toute seule au bout de 100 tours."
    reponse: faux
    explication: "Sans condition d'arrêt, elle tourne sans fin."
    phrase: "Oublier la condition d'arrêt : un cycle dans les données fait tourner la requête sans fin."
  - affirmation: "Une CTE récursive a une partie de départ et une partie qui se rappelle, reliées par `UNION ALL`."
    reponse: vrai
    explication: "Le départ, puis chaque étage."
    phrase: "Une CTE récursive a un départ et une partie qui se rappelle, reliés par `UNION ALL`."
---

## Définition

**`WITH RECURSIVE`** définit une requête nommée qui **se lit elle-même** : une partie de **départ**, puis une partie qui ajoute l'étage suivant, jusqu'à ce qu'il n'y ait plus rien. Elle sert à parcourir des arbres et des hiérarchies.

## Analogie

Remonter son arbre généalogique : on part de soi, on ajoute ses parents, puis leurs parents, jusqu'au bout des archives.

## En pratique

```sql
CREATE TABLE employe (id INTEGER PRIMARY KEY, nom TEXT, chef_id INTEGER);
INSERT INTO employe VALUES (1, 'Grace', NULL), (2, 'Ada', 1), (3, 'Alan', 2);
WITH RECURSIVE chaine(id, nom, niveau) AS (
  SELECT id, nom, 0 FROM employe WHERE id = 3            -- départ
  UNION ALL
  SELECT e.id, e.nom, c.niveau + 1
  FROM employe e JOIN chaine c ON e.id = (SELECT chef_id FROM employe WHERE id = c.id)
)
SELECT nom, niveau FROM chaine;   -- Alan 0, Ada 1, Grace 2
```

## Pièges courants

- Oublier la condition d'arrêt : un cycle dans les données fait tourner la requête sans fin.
- Écrire `UNION` au lieu de `UNION ALL` sans savoir pourquoi : plus lent, mais il coupe les cycles.

## À retenir

- Une CTE récursive a un départ et une partie qui se rappelle, reliés par `UNION ALL`.
- Une CTE récursive parcourt arbres et hiérarchies.
