---
mot: EQUAL
titre: EQUAL
niveau: 1
voir_aussi: [COMPARISON, "NULL", CONDITION]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "La condition `ville = NULL` renvoie les lignes dont la ville est vide."
    reponse: faux
    explication: "Comparer à NULL donne inconnu, jamais vrai : il faut écrire IS NULL."
    phrase: "Écrire `= NULL` : ce test ne renvoie jamais vrai. Utiliser `IS NULL`."
  - affirmation: "`<>` teste la différence entre deux valeurs."
    reponse: vrai
    explication: "`<>` (ou `!=`) garde les lignes où les deux valeurs ne sont pas égales."
    phrase: "`=` teste l'égalité, `<>` la différence."
---

## Définition

Le signe **`=`** teste l'**égalité** de deux valeurs et renvoie vrai, faux ou inconnu (si une valeur est `NULL`). `<>` ou `!=` testent la différence.

## Analogie

Comparer deux étiquettes : « Lyon » et « Lyon » sont égales. Une étiquette blanche (NULL) ne ressemble à rien, même pas à une autre étiquette blanche.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon'), ('Alan', 'Paris'), ('Grace', NULL);

SELECT nom FROM client WHERE ville = 'Lyon';   -- Ada
SELECT nom FROM client WHERE ville <> 'Lyon';  -- Alan seulement : Grace est NULL
```

## Pièges courants

- Écrire `= NULL` : ce test ne renvoie jamais vrai. Utiliser `IS NULL`.
- Croire que la casse ne compte pas : `'lyon' = 'Lyon'` est faux dans SQLite (comparaison binaire par défaut), mais souvent vrai avec MySQL (collation insensible à la casse par défaut).

## À retenir

- `=` teste l'égalité, `<>` la différence.
- `NULL` ne se compare pas avec `=`.
- Vérifier la collation du SGBD pour les textes.
