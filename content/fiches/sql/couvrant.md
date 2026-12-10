---
mot: COUVRANT
titre: Index couvrant
niveau: 3
voir_aussi: [INDEX, EXPLAIN, COMPOSEE]
docs:
  - titre: Documentation SQLite – Index couvrants
    url: https://www.sqlite.org/queryplanner.html#covidx
defis:
  - affirmation: "Un index couvrant doit contenir toutes les colonnes de la table."
    reponse: faux
    explication: "Seulement celles dont la requête a besoin."
    phrase: "Un index couvrant contient les colonnes dont la requête a besoin."
  - affirmation: "Avec un index couvrant, la table elle-même n'est pas lue."
    reponse: vrai
    explication: "Tout est déjà dans l'index."
    phrase: "Avec un index couvrant, la table elle-même n'est pas lue."
---

## Définition

Un **index couvrant** contient **toutes les colonnes** dont une requête a besoin. La base répond **avec l'index seul**, sans aller lire la table. SQLite l'affiche « USING COVERING INDEX ».

## Analogie

Un index de livre qui donnerait aussi la définition du mot : plus besoin d'ouvrir la page.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, ville TEXT, nom TEXT, adresse TEXT);
CREATE INDEX idx_ville_nom ON client(ville, nom);
EXPLAIN QUERY PLAN SELECT nom FROM client WHERE ville = 'Lyon';
-- SEARCH client USING COVERING INDEX idx_ville_nom (ville=?)
```

## Pièges courants

- Ajouter une colonne au `SELECT` : l'index ne couvre plus et la table est relue.
- Faire des index énormes pour tout couvrir : ils ralentissent chaque écriture.

## À retenir

- Un index couvrant contient les colonnes dont la requête a besoin.
- Avec un index couvrant, la table elle-même n'est pas lue.
