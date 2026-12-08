---
mot: WHERE
titre: WHERE
niveau: 1
voir_aussi: [SELECT, HAVING, "NULL", INDEX]
docs:
  - titre: Documentation PostgreSQL – Table Expressions (WHERE, GROUP BY, HAVING)
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "`WHERE` filtre les lignes avant le `GROUP BY`."
    reponse: vrai
    explication: "`HAVING` filtre après."
    phrase: "Filtre les lignes, avant `GROUP BY`."
  - affirmation: "Mélanger `AND` et `OR` sans parenthèses est toujours sans ambiguïté."
    reponse: faux
    explication: "Il faut des parenthèses."
    phrase: "Parenthèses dès qu'on mélange `AND` et `OR`."
---

## Définition

La clause **`WHERE`** filtre les lignes avec une condition : comparaisons (`=`, `<>`, `<`), `AND` / `OR` / `NOT`, `IN (…)`, `BETWEEN`, `LIKE 'A%'`, `IS NULL`. Elle s'applique **avant** tout regroupement. Une colonne souvent filtrée gagne à avoir un index.

## Analogie

Le tamis d'un chercheur d'or : seule la condition décide de ce qui reste dans la batée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

SELECT nom FROM client WHERE ville = 'Lyon' AND nom LIKE 'A%';
SELECT nom FROM client WHERE id IN (1, 3);
SELECT nom FROM client WHERE ville IS NOT NULL;
```

## Pièges courants

- Écrire `= NULL` au lieu de `IS NULL` : la condition n'est jamais vraie.
- Mélanger `AND` et `OR` sans parenthèses.
- Appliquer une fonction à la colonne filtrée (`upper(nom) = …`) : l'index n'est plus utilisé.

## À retenir

- Filtre les lignes, avant `GROUP BY`.
- `IS NULL` pour les valeurs absentes.
- Parenthèses dès qu'on mélange `AND` et `OR`.
