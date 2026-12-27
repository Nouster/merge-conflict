---
mot: FILTERING
titre: FILTERING
niveau: 1
voir_aussi: [WHERE, CONDITION, HAVING]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Filtrer les lignes dans l'application plutôt que dans `WHERE` est toujours la bonne pratique."
    reponse: faux
    explication: "La base sait filtrer avant de transférer les données : on ne charge que ce qui sert."
    phrase: "Charger toute la table puis filtrer en Java : on transfère des lignes inutiles."
  - affirmation: "`WHERE` filtre les lignes ; `HAVING` filtre les groupes."
    reponse: vrai
    explication: "HAVING s'applique après GROUP BY, sur les résultats agrégés."
    phrase: "Filtrer les groupes avec `HAVING`."
---

## Définition

Le **filtrage** garde seulement les lignes qui répondent à un critère. En SQL, on le fait avec `WHERE` (sur les lignes) et `HAVING` (sur les groupes, après `GROUP BY`).

## Analogie

Un tamis : on ne garde que ce qui passe la maille. Le tamis est mieux placé à la source qu'après avoir transporté tout le sable.

## En pratique

```sql
CREATE TABLE film (titre TEXT, annee INTEGER);
INSERT INTO film VALUES ('Alien', 1979), ('Heat', 1995), ('Dune', 2021);

SELECT titre FROM film WHERE annee >= 1990;  -- Heat et Dune
```

## Pièges courants

- Charger toute la table puis filtrer en Java : on transfère des lignes inutiles.
- Confondre `WHERE` et `HAVING` : `WHERE` ne peut pas tester `COUNT(*)`.

## À retenir

- Filtrer avec `WHERE`.
- Filtrer les groupes avec `HAVING`.
- Laisser la base filtrer.
