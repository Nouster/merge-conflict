---
mot: RANK
titre: RANK
niveau: 3
voir_aussi: [OVER, PARTITION, DESC]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre intégrées
    url: https://www.sqlite.org/windowfunctions.html#built_in_window_functions
defis:
  - affirmation: "Avec `RANK`, deux ex aequo à la 2e place sont suivis d'un 3e."
    reponse: faux
    explication: "Le suivant est 4e : `RANK` laisse un trou."
    phrase: "`RANK` laisse un trou après une égalité."
  - affirmation: "`ROW_NUMBER` donne un numéro différent à chaque ligne, même à égalité."
    reponse: vrai
    explication: "1, 2, 3, 4."
    phrase: "`ROW_NUMBER` donne un numéro différent à chaque ligne."
---

## Définition

**`RANK()`** classe les lignes selon l'`ORDER BY` de son `OVER`. Les ex aequo partagent leur place, et la suivante **saute** : 1, 2, 2, 4. `DENSE_RANK` ne saute pas, `ROW_NUMBER` ne partage jamais.

## Analogie

Le podium des Jeux : deux médailles d'argent, et pas de bronze.

## En pratique

```sql
CREATE TABLE score (joueur TEXT, points INTEGER);
INSERT INTO score VALUES ('Ada', 300), ('Alan', 200), ('Grace', 200), ('Linus', 100);
SELECT joueur,
  RANK()       OVER (ORDER BY points DESC) AS r,    -- 1, 2, 2, 4
  DENSE_RANK() OVER (ORDER BY points DESC) AS d,    -- 1, 2, 2, 3
  ROW_NUMBER() OVER (ORDER BY points DESC) AS n     -- 1, 2, 3, 4
FROM score;
```

## Pièges courants

- Garder « le premier de chaque groupe » avec `RANK` : à égalité, il y en a plusieurs.
- Oublier l'`ORDER BY` dans `OVER` : toutes les lignes sont à égalité.

## À retenir

- `RANK` laisse un trou après une égalité.
- `ROW_NUMBER` donne un numéro différent à chaque ligne.
