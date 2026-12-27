---
mot: ROWS
titre: ROWS
niveau: 3
voir_aussi: ["WINDOWING", "OVER", "RANGE"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions de fenêtre"
    url: https://www.postgresql.org/docs/current/tutorial-window.html
defis:
  - affirmation: "`ROWS` et `RANGE` donnent toujours le même résultat."
    reponse: faux
    explication: "`RANGE` compte les valeurs et `ROWS` compte les lignes : avec des doublons, les résultats diffèrent."
    phrase: "`ROWS` compte des lignes, pas des valeurs."
  - affirmation: "`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` prend la ligne courante et les deux lignes d'avant."
    reponse: vrai
    explication: "On obtient une moyenne ou une somme glissante sur trois lignes."
    phrase: "`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` prend la ligne courante et les deux précédentes."
---

## Définition

**`ROWS`** définit un **cadre de fenêtre** en comptant des **lignes** : `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` désigne la ligne courante et les deux précédentes.

## Analogie

Une moyenne glissante sur les trois derniers relevés de température : on regarde toujours les trois dernières mesures.

## En pratique

```sql
CREATE TABLE vente (jour INTEGER, montant INTEGER);
INSERT INTO vente VALUES (1, 10), (2, 20), (3, 30), (4, 40);

SELECT jour,
  SUM(montant) OVER (ORDER BY jour
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS somme_3j
FROM vente;   -- 10, 30, 60, 90
```

## Pièges courants

- Croire que `ROWS` et `RANGE` sont équivalents : avec des valeurs répétées, ils ne comptent pas pareil.
- Oublier `ORDER BY` : sans ordre, « les deux lignes précédentes » n'a pas de sens.

## À retenir

- `ROWS` compte des lignes, pas des valeurs.
- `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` prend la ligne courante et les deux précédentes.
- `ROWS` compte des lignes.
- `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` = fenêtre glissante de 3 lignes.
