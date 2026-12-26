---
mot: DDL
titre: DDL
niveau: 1
voir_aussi: [CREATE, ALTER, DROP]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "DDL sert à ajouter des lignes dans une table."
    reponse: faux
    explication: "Ajouter des lignes relève du DML (INSERT), pas du DDL."
    phrase: "Ajouter des lignes relève du DML, pas du DDL."
  - affirmation: "CREATE, ALTER et DROP sont des commandes DDL."
    reponse: vrai
    explication: "Elles créent, modifient ou suppriment la structure."
    phrase: "CREATE, ALTER et DROP sont des commandes DDL."
---

## Définition

Le **DDL** (Data Definition Language) regroupe les commandes SQL qui créent ou modifient la **structure** de la base : tables, colonnes, index. Il ne touche pas directement aux données des lignes.

## Analogie

Le plan d'un immeuble : on décide où sont les pièces et combien il y en a, avant d'y installer des habitants.

## En pratique

```sql
CREATE TABLE livre (id INTEGER PRIMARY KEY, titre TEXT NOT NULL);
ALTER TABLE livre ADD COLUMN annee INTEGER;
DROP TABLE livre;
```

## Pièges courants

- `DROP TABLE` supprime la table et toutes ses lignes, définitivement.
- Croire que le DDL est toujours annulable : en MySQL, une instruction DDL valide implicitement la transaction en cours.

## À retenir

- Ajouter des lignes relève du DML, pas du DDL.
- CREATE, ALTER et DROP sont des commandes DDL.
- DDL = structure, DML = données.
