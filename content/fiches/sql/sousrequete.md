---
mot: SOUSREQUETE
titre: Sous-requête
niveau: 3
voir_aussi: [CORRELEE, WITH, EXISTS]
docs:
  - titre: Documentation SQLite – Sous-requêtes
    url: https://www.sqlite.org/lang_expr.html#subq
defis:
  - affirmation: "`NOT IN (sous-requête)` marche bien même si la sous-requête renvoie un `NULL`."
    reponse: faux
    explication: "Un seul `NULL` et `NOT IN` ne garde plus aucune ligne."
    phrase: "Écrire `NOT IN (sous-requête)` quand elle peut renvoyer un `NULL` : préférer `NOT EXISTS`."
  - affirmation: "Une sous-requête scalaire renvoie une seule valeur."
    reponse: vrai
    explication: "On peut la comparer avec `=` ou `>`."
    phrase: "Une sous-requête scalaire renvoie une seule valeur."
---

## Définition

Une **sous-requête** est un `SELECT` **entre parenthèses** à l'intérieur d'une autre requête : dans `WHERE`, dans `FROM`, ou à la place d'une valeur.

## Analogie

Une question dans la question : « les produits plus chers que… le prix moyen ».

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('Stylo', 2), ('Sac', 35), ('Livre', 18);
SELECT nom FROM produit WHERE prix > (SELECT AVG(prix) FROM produit);   -- Sac
SELECT m.moyenne FROM (SELECT AVG(prix) AS moyenne FROM produit) AS m;
```

## Pièges courants

- Écrire `NOT IN (sous-requête)` quand elle peut renvoyer un `NULL` : préférer `NOT EXISTS`.
- Empiler trois niveaux de sous-requêtes : `WITH` les rend lisibles.

## À retenir

- Une sous-requête est un `SELECT` entre parenthèses dans une autre requête.
- Une sous-requête scalaire renvoie une seule valeur.
