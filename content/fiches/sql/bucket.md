---
mot: BUCKET
titre: BUCKET
niveau: 2
voir_aussi: [GROUP, CASE, CEIL]
docs:
  - titre: Documentation PostgreSQL – Fonctions mathématiques (width_bucket)
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "Un `CASE` sans `ELSE` range toutes les valeurs dans une tranche par défaut."
    reponse: faux
    explication: "Sans `ELSE`, une valeur hors des tranches devient `NULL`."
    phrase: "Oublier le `ELSE` : une valeur hors des tranches devient `NULL`."
  - affirmation: "Un bucket est une tranche de valeurs."
    reponse: vrai
    explication: "C'est une plage dans laquelle on range des valeurs proches."
    phrase: "Un bucket est une tranche de valeurs."
---

## Définition

Un **bucket** (seau) est une tranche de valeurs dans laquelle on range des lignes, par exemple des montants de moins de 10 €. En SQLite, on le construit avec `CASE` puis `GROUP BY` ; PostgreSQL propose aussi la fonction `width_bucket`.

## Analogie

Trier des pièces dans des tiroirs : petite monnaie, moyenne, grosse. Chaque pièce va dans un seul tiroir.

## En pratique

```sql
CREATE TABLE achat (id INTEGER, montant REAL);
INSERT INTO achat VALUES (1, 4), (2, 12), (3, 27), (4, 8);

SELECT CASE
         WHEN montant < 10 THEN '0-9'
         WHEN montant < 20 THEN '10-19'
         ELSE '20+'
       END AS tranche,
       COUNT(*) AS nombre
FROM achat
GROUP BY tranche;
```

## Pièges courants

- Des bornes mal écrites laissent des trous ou des doublons entre deux tranches.
- Oublier le `ELSE` : une valeur hors des tranches devient `NULL`.

## À retenir

- Un bucket est une tranche de valeurs.
- Un `CASE` suivi d'un `GROUP BY` le construit en SQLite.
