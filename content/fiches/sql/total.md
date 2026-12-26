---
mot: TOTAL
titre: TOTAL
niveau: 1
voir_aussi: [SUM, AGREGAT, COUNT]
docs:
  - titre: Documentation SQLite – Fonctions d'agrégat
    url: https://www.sqlite.org/lang_aggfunc.html
defis:
  - affirmation: "`SUM` sur un ensemble de lignes vide renvoie 0."
    reponse: faux
    explication: "Sur un ensemble vide, SUM renvoie NULL ; COALESCE(SUM(...), 0) donne 0."
    phrase: "Croire qu'un total vide vaut 0 : il vaut `NULL`. Utiliser `COALESCE(SUM(...), 0)`."
  - affirmation: "`SUM(montant)` additionne les montants de toutes les lignes retenues."
    reponse: vrai
    explication: "C'est le total de l'ensemble filtré."
    phrase: "`SUM` additionne les lignes retenues."
---

## Définition

Un **total** est la somme de l'ensemble. En SQL, on l'obtient avec `SUM(...)`, souvent calculé sur toutes les lignes retenues par `WHERE`.

## Analogie

Le total en bas d'une facture : il additionne toutes les lignes du dessus, pas seulement la dernière.

## En pratique

```sql
CREATE TABLE depense (categorie TEXT, montant INTEGER);
INSERT INTO depense VALUES ('Repas', 12), ('Transport', 30), ('Repas', 8);

SELECT SUM(montant) AS total FROM depense;                          -- 50
SELECT SUM(montant) AS total FROM depense WHERE categorie = 'Loisirs'; -- NULL
```

## Pièges courants

- Croire qu'un total vide vaut 0 : il vaut `NULL`. Utiliser `COALESCE(SUM(...), 0)`.
- Joindre deux tables avant de sommer : les lignes peuvent être dupliquées et le total gonflé.

## À retenir

- `SUM` additionne les lignes retenues.
- Un total vide donne `NULL`.
- Attention aux jointures qui dupliquent les lignes.
