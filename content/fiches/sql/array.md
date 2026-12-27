---
mot: ARRAY
titre: ARRAY (tableau)
niveau: 3
voir_aussi: [JSON, JSONB, NORMALIZATION]
docs:
  - titre: Documentation PostgreSQL – Tableaux
    url: https://www.postgresql.org/docs/current/arrays.html
defis:
  - affirmation: "Tous les moteurs SQL proposent un type ARRAY."
    reponse: faux
    explication: "SQLite et MySQL n'ont pas ce type : on passe alors par une table de liaison ou du JSON."
    phrase: "Tous les SGBD n'ont pas ce type : SQLite et MySQL n'en ont pas, ils passent par une table de liaison ou du JSON."
  - affirmation: "Chercher un élément dans un tableau ne profite pas d'un index B-tree ordinaire."
    reponse: vrai
    explication: "PostgreSQL utilise un index GIN pour cela."
    phrase: "Chercher un élément dans un tableau (`ANY`) ne profite pas d'un index B-tree ordinaire : PostgreSQL utilise un index GIN."
---

## Définition

**`ARRAY`** est un type de colonne qui range plusieurs valeurs de même type dans une seule cellule. Il sert aux petites listes, comme les étiquettes d'un article, sans table supplémentaire.

## Analogie

Une case de classeur qui contient une liste de courses écrite au crayon, au lieu d'une ligne par article. La liste est pratique tant qu'on ne cherche pas dedans : relier chaque élément à d'autres tables devient vite compliqué.

## En pratique

```text
-- PostgreSQL
CREATE TABLE article (id INTEGER PRIMARY KEY, tags TEXT[]);
INSERT INTO article VALUES (1, ARRAY['sql', 'web']);
SELECT id FROM article WHERE 'web' = ANY(tags);
```

## Pièges courants

- Tous les SGBD n'ont pas ce type : SQLite et MySQL n'en ont pas, ils passent par une table de liaison ou du JSON.
- Chercher un élément dans un tableau (`ANY`) ne profite pas d'un index B-tree ordinaire : PostgreSQL utilise un index GIN.

## À retenir

- `colonne TYPE[]` range une liste dans une seule cellule (PostgreSQL).
- Une liste qu'on interroge souvent ou qu'on relie à d'autres données va plutôt dans une table de liaison.
- Un tableau reste propre à chaque moteur : vérifier avant de concevoir.
