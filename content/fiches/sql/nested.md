---
mot: NESTED
titre: NESTED
niveau: 2
voir_aussi: [CORRELEE, CTE, SOUSREQUETE]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "« Dans PostgreSQL, `= (SELECT ...)` accepte une sous-requête qui renvoie plusieurs lignes. »"
    reponse: faux
    explication: "PostgreSQL renvoie une erreur ; il faut IN."
    phrase: "Dans PostgreSQL, une sous-requête de `=` qui renvoie plusieurs lignes provoque une erreur."
  - affirmation: "« Une sous-requête se place entre parenthèses, dans une autre requête. »"
    reponse: vrai
    explication: "Elle s'exécute à l'intérieur de la requête qui la contient."
    phrase: "Une sous-requête se place entre parenthèses, à l'intérieur d'une autre requête."
---

## Définition

Une **sous-requête** (*nested query* en anglais) se place entre parenthèses, à l'intérieur d'une autre requête. Elle fournit une valeur, une liste ou une table à la requête englobante.

## Analogie

Des poupées russes : une requête à l'intérieur de l'autre, et la plus petite s'ouvre d'abord.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('stylo', 2), ('cahier', 5), ('sac', 20);
SELECT nom FROM produit
WHERE prix > (SELECT AVG(prix) FROM produit);  -- sac
```

## Pièges courants

- Dans PostgreSQL, une sous-requête de `=` qui renvoie plusieurs lignes provoque une erreur. On utilise `IN`. SQLite, lui, prend la première ligne sans avertir.
- Une sous-requête corrélée est réévaluée pour chaque ligne : elle peut être lente sur une grande table.

## À retenir

- Une sous-requête se place entre parenthèses, à l'intérieur d'une autre requête.
- Elle peut renvoyer une valeur, une liste ou une table.
- Une sous-requête corrélée utilise la ligne de la requête englobante.
