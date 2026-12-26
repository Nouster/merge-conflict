---
mot: ORDER
titre: ORDER
niveau: 1
voir_aussi: [TRI, SORT, DESC]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Sans `ORDER BY`, le SGBD garantit l'ordre des lignes du résultat."
    reponse: faux
    explication: "Sans ORDER BY, l'ordre n'est pas garanti : il peut changer d'une exécution à l'autre."
    phrase: "Sans `ORDER BY`, pas d'ordre garanti."
  - affirmation: "`ORDER BY note DESC` trie du plus grand au plus petit."
    reponse: vrai
    explication: "DESC inverse l'ordre croissant, qui est celui par défaut (ASC)."
    phrase: "`ASC` croissant (défaut), `DESC` décroissant."
---

## Définition

**`ORDER BY`** trie les lignes d'un résultat, par une ou plusieurs colonnes, en ordre croissant (`ASC`, par défaut) ou décroissant (`DESC`).

## Analogie

Ranger des fiches par ordre alphabétique avant de les donner : sans consigne, on les donne comme elles sont tombées.

## En pratique

```sql
CREATE TABLE eleve (nom TEXT, note INTEGER);
INSERT INTO eleve VALUES ('Ada', 14), ('Alan', 18), ('Grace', 14);

SELECT nom, note FROM eleve ORDER BY note DESC, nom ASC;
```

## Pièges courants

- Compter sur un ordre sans `ORDER BY` : l'ordre n'est pas garanti.
- Oublier où vont les `NULL` : SQLite et MySQL les placent en premier en ordre croissant, PostgreSQL en dernier.

## À retenir

- Sans `ORDER BY`, pas d'ordre garanti.
- `ASC` croissant (défaut), `DESC` décroissant.
- Plusieurs colonnes : séparées par des virgules.
