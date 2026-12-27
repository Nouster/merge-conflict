---
mot: RETRIEVE
titre: RETRIEVE
niveau: 1
voir_aussi: ["SELECT", "FETCH", "CURSEUR"]
docs:
  - titre: "Documentation PostgreSQL – FETCH"
    url: https://www.postgresql.org/docs/current/sql-fetch.html
defis:
  - affirmation: "En anglais, « retrieve » signifie aller chercher et rapporter des données."
    reponse: vrai
    explication: "En SQL, ce rôle revient à SELECT."
    phrase: "Retrieve = aller chercher : `SELECT`."
  - affirmation: "`FETCH` et `SELECT` font exactement la même chose."
    reponse: faux
    explication: "SELECT demande le résultat ; FETCH lit depuis un curseur."
    phrase: "Récupérer toute une table sans `WHERE` ni `LIMIT` : lent et lourd."
---

## Définition

**Retrieve** veut dire aller chercher des données et les rapporter. En SQL, on le fait avec `SELECT` ; `FETCH` sert à lire un résultat ligne par ligne via un curseur.

## Analogie

Un bibliothécaire qui va chercher les livres demandés sur les rayons et les pose sur le comptoir.

## En pratique

```sql
CREATE TABLE livre (titre TEXT, annee INTEGER);
INSERT INTO livre VALUES ('Dune', 1965), ('Emma', 1815);

SELECT titre FROM livre WHERE annee > 1900;
```

## Pièges courants

- Récupérer toute une table sans `WHERE` ni `LIMIT` : lent et lourd.
- Confondre `SELECT` (le résultat) et `FETCH` (la lecture par curseur).

## À retenir

- Retrieve = aller chercher : `SELECT`.
- Filtrer dans la requête.
- `FETCH` lit ligne par ligne.
