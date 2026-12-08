---
mot: "NULL"
titre: "NULL"
niveau: 2
voir_aussi: [WHERE, AGREGAT, CONTRAINTE]
docs:
  - titre: Documentation PostgreSQL – Comparison Functions and Operators
    url: https://www.postgresql.org/docs/current/functions-comparison.html
defis:
  - affirmation: "`NULL` n'est ni 0 ni une chaîne vide."
    reponse: vrai
    explication: "C'est une valeur absente ou inconnue."
    phrase: "Absent ou inconnu, ni 0 ni ''."
  - affirmation: "`WHERE email = NULL` trouve les lignes sans email."
    reponse: faux
    explication: "Il faut `IS NULL`."
    phrase: "Écrire `= NULL` ou `<> NULL`."
---

## Définition

**`NULL`** représente une valeur **absente ou inconnue**. Ce n'est ni zéro ni une chaîne vide. Toute comparaison avec `NULL` donne « inconnu » : `x = NULL` n'est jamais vrai, il faut écrire **`x IS NULL`**. `coalesce(x, 'défaut')` remplace un `NULL` par une valeur.

## Analogie

Une case laissée vide sur un formulaire : on ne sait pas si la personne n'a pas de téléphone ou si elle n'a pas voulu le donner.

## En pratique

```sql
CREATE TABLE contact (nom TEXT, tel TEXT);
INSERT INTO contact VALUES ('Ada', '0601020304'), ('Alan', NULL);
SELECT nom FROM contact WHERE tel = NULL;          -- aucun résultat !
SELECT nom FROM contact WHERE tel IS NULL;         -- Alan
SELECT nom, coalesce(tel, 'inconnu') FROM contact;
SELECT count(*), count(tel) FROM contact;          -- 2, 1
```

## Pièges courants

- Écrire `= NULL` ou `<> NULL`.
- Oublier que `count(colonne)` et les agrégats ignorent les `NULL`.
- Utiliser `NOT IN` avec une sous-requête qui contient un `NULL` : aucun résultat.

## À retenir

- Absent ou inconnu, ni 0 ni ''.
- `IS NULL` / `IS NOT NULL`.
- `NOT NULL` sur les colonnes obligatoires.
