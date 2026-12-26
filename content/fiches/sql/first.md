---
mot: FIRST
titre: FIRST
niveau: 1
voir_aussi: ["NULL", TRI, ISNULL]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Dans toutes les bases, `NULL` vient toujours en premier lors d'un tri croissant."
    reponse: faux
    explication: "Cela dépend de la base : SQLite le place en premier, PostgreSQL en dernier."
    phrase: "Préciser `NULLS FIRST` ou `NULLS LAST` pour ne rien laisser au hasard."
  - affirmation: "`ville = NULL` ne trouve pas les lignes dont la ville est absente."
    reponse: vrai
    explication: "Il faut écrire `ville IS NULL`."
    phrase: "Pour tester l'absence, utiliser `IS NULL`."
---

## Définition

**`NULLS FIRST`** est une option de `ORDER BY` qui place les valeurs absentes (`NULL`) avant les autres. Elle s'écrit après le nom de la colonne, par exemple `ORDER BY ville NULLS FIRST`.

## Analogie

C'est un classement où les fiches sans adresse sont posées en haut de la pile, avant les autres.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', NULL), (3, 'Grace', 'Paris');

SELECT nom, ville
FROM client
ORDER BY ville NULLS FIRST;
```

## Pièges courants

- Supposer que `NULL` se trie au même endroit partout : SQLite le met en premier en croissant, PostgreSQL en dernier.
- Écrire `ville = NULL` pour trouver les absents : on utilise `IS NULL`.

## À retenir

- `NULLS FIRST` place les absents en tête du tri.
- Préciser `NULLS FIRST` ou `NULLS LAST` pour ne rien laisser au hasard.
- Pour tester l'absence, utiliser `IS NULL`.
