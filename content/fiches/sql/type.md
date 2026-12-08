---
mot: TYPE
titre: Type de colonne
niveau: 1
voir_aussi: [COLONNE, TABLE, "NULL"]
docs:
  - titre: Documentation PostgreSQL – Data Types
    url: https://www.postgresql.org/docs/current/datatype.html
---

## Définition

Chaque colonne a un **type** qui dit quelles valeurs elle accepte : nombre entier, texte, date, décimal… La base refuse (ou convertit) une valeur qui ne correspond pas.

## Analogie

Les cases d'un formulaire papier : « date de naissance » attend une date, pas un prénom.

## En pratique

```sql
CREATE TABLE produit (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  prix DECIMAL(8,2),      -- 8 chiffres dont 2 après la virgule
  cree_le DATE
);
```

## Pièges courants

- Stocker un prix en `REAL` (virgule flottante) : 0.1 + 0.2 n'y fait pas exactement 0.3.
- Mettre des dates dans une colonne `TEXT` : le tri et les calculs de dates deviennent faux.

## À retenir

- Chaque colonne a un type.
- `DECIMAL` pour l'argent, `DATE` pour les dates.
