---
mot: "FALSE"
titre: "FALSE"
niveau: 1
voir_aussi: [BOOLEAN, "TRUE", "NULL"]
docs:
  - titre: Documentation SQLite – Types de données
    url: https://www.sqlite.org/datatype3.html
defis:
  - affirmation: "Dans SQLite, `FALSE` est une valeur distincte de `0`."
    reponse: faux
    explication: "Depuis la version 3.23, FALSE est un alias de 0 : SQLite n'a pas de type booléen séparé."
    phrase: "Dans SQLite, `FALSE` vaut `0`."
  - affirmation: "`WHERE faite = FALSE` ne renvoie pas les lignes où `faite` est vide."
    reponse: vrai
    explication: "NULL n'est pas égal à FALSE : le test donne inconnu, et la ligne est écartée."
    phrase: "`NULL` n'est ni vrai ni faux."
---

## Définition

**`FALSE`** est la valeur logique **opposée à vrai**. Dans PostgreSQL et MySQL, c'est un vrai type booléen ; dans SQLite, c'est un alias de `0`.

## Analogie

Un interrupteur sur la position « éteint ». Une lampe absente de la pièce (NULL) n'est pas éteinte : elle n'est simplement pas là.

## En pratique

```sql
CREATE TABLE tache (titre TEXT, faite BOOLEAN NOT NULL DEFAULT FALSE);
INSERT INTO tache (titre) VALUES ('Lire la fiche'), ('Coder');
UPDATE tache SET faite = TRUE WHERE titre = 'Coder';

SELECT titre FROM tache WHERE faite = FALSE;  -- Lire la fiche
```

## Pièges courants

- Croire que `NULL` et `FALSE` sont la même chose : `NULL` est écarté par `= FALSE`.
- Stocker `'FALSE'` comme texte : ce n'est pas une valeur booléenne, `WHERE faite` ne se comporte pas comme attendu.

## À retenir

- `FALSE` : l'opposé de vrai.
- Dans SQLite, `FALSE` vaut `0`.
- `NULL` n'est ni vrai ni faux.
