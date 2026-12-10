---
mot: SELECTIVITE
titre: Sélectivité
niveau: 3
voir_aussi: [INDEX, SCAN, ANALYZE]
docs:
  - titre: Documentation SQLite – Planificateur de requêtes
    url: https://www.sqlite.org/queryplanner.html
defis:
  - affirmation: "Un index aide toujours, même sur une colonne qui n'a que deux valeurs."
    reponse: faux
    explication: "Il aide peu : il garde la moitié des lignes."
    phrase: "Un index aide peu sur une colonne à deux valeurs."
  - affirmation: "Plus une condition garde peu de lignes, plus un index sur elle est utile."
    reponse: vrai
    explication: "C'est une condition sélective."
    phrase: "Plus une condition garde peu de lignes, plus l'index aide."
---

## Définition

La **sélectivité** d'une condition dit **quelle part des lignes** elle garde. Une condition qui garde 1 ligne sur 100 000 est très sélective : un index y est précieux. Une qui en garde la moitié l'est peu.

## Analogie

Chercher « les gens qui portent des chaussures » dans une foule ne réduit rien ; chercher « celui au chapeau rouge » isole une personne.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT, actif INTEGER);
CREATE INDEX idx_email ON client(email);   -- très sélectif : utile
-- un index sur actif (0 ou 1) serait peu sélectif : rarement utile
ANALYZE;   -- donne au planificateur les statistiques pour en juger
```

## Pièges courants

- Indexer une colonne booléenne en espérant accélérer : la base l'ignore souvent.
- Juger la sélectivité sans regarder les vraies données.

## À retenir

- Plus une condition garde peu de lignes, plus l'index aide.
- Un index aide peu sur une colonne à deux valeurs.
