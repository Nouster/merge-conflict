---
mot: GENERATED
titre: GENERATED
niveau: 3
voir_aussi: ["COLUMN", "CHECK", "DEFAULT"]
docs:
  - titre: "Documentation PostgreSQL – Colonnes générées"
    url: https://www.postgresql.org/docs/current/ddl-generated-columns.html
defis:
  - affirmation: "On peut écrire directement une valeur dans une colonne `GENERATED ALWAYS`."
    reponse: faux
    explication: "La base refuse l'écriture explicite dans une colonne générée."
    phrase: "La base refuse une valeur fournie explicitement."
  - affirmation: "La valeur d'une colonne générée est calculée par la base à partir d'autres colonnes."
    reponse: vrai
    explication: "On change les colonnes de départ, jamais la colonne calculée."
    phrase: "La base la calcule à partir des autres colonnes."
---

## Définition

Une **colonne générée** (`GENERATED ALWAYS AS (expression) STORED`) a sa valeur **calculée par la base** à partir d'autres colonnes de la même ligne. Elle se met à jour toute seule quand ces colonnes changent.

## Analogie

Le total d'une facture : on ne le tape pas, il se déduit des lignes qui le composent.

## En pratique

```sql
CREATE TABLE ligne (qte INTEGER, prix NUMERIC,
  total NUMERIC GENERATED ALWAYS AS (qte * prix) STORED);
INSERT INTO ligne (qte, prix) VALUES (3, 2.5);
SELECT total FROM ligne;   -- 7.5
```

## Pièges courants

- Écrire dans la colonne générée : la base refuse une valeur fournie explicitement.
- Croire qu'on peut la modifier directement : on modifie les colonnes qui la calculent.

## À retenir

- La base refuse une valeur fournie explicitement.
- La base la calcule à partir des autres colonnes.
- Calculée par la base, jamais saisie.
- Basée sur d'autres colonnes de la même ligne.
