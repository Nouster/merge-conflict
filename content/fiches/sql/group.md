---
mot: GROUP
titre: GROUP BY
niveau: 2
voir_aussi: [AGREGAT, HAVING, SUM, AVG]
docs:
  - titre: Documentation SQLite – SELECT (GROUP BY)
    url: https://www.sqlite.org/lang_select.html#resultset
defis:
  - affirmation: "`GROUP BY` trie forcément le résultat."
    reponse: faux
    explication: "L'ordre n'est garanti qu'avec `ORDER BY`."
    phrase: "Compter sur `GROUP BY` pour trier : seul `ORDER BY` garantit l'ordre."
  - affirmation: "Avec `GROUP BY ville`, on obtient une ligne par ville."
    reponse: vrai
    explication: "Les agrégats sont calculés pour chaque groupe."
    phrase: "Avec `GROUP BY ville`, on obtient une ligne par ville."
---

## Définition

**`GROUP BY`** rassemble les lignes qui ont la même valeur dans une ou plusieurs colonnes. Chaque groupe donne **une ligne** du résultat, avec ses agrégats (`COUNT`, `SUM`…).

## Analogie

Trier des pièces de monnaie en tas par valeur, puis compter chaque tas.

## En pratique

```sql
CREATE TABLE vente (ville TEXT, montant REAL);
INSERT INTO vente VALUES ('Lyon', 10), ('Lyon', 30), ('Paris', 25);
SELECT ville, count(*) AS nb, SUM(montant) AS total
FROM vente
GROUP BY ville
ORDER BY total DESC;   -- Lyon 2 40 / Paris 1 25
```

## Pièges courants

- Afficher une colonne ni groupée ni agrégée : PostgreSQL refuse, SQLite renvoie une valeur au hasard du groupe.
- Compter sur `GROUP BY` pour trier : seul `ORDER BY` garantit l'ordre.

## À retenir

- Avec `GROUP BY ville`, on obtient une ligne par ville.
- Chaque colonne affichée est groupée ou agrégée.
