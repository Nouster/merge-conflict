---
mot: CUMUL
titre: Cumul (somme courante)
niveau: 3
voir_aussi: [SUM, OVER, FENETRE]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre (cadre)
    url: https://www.sqlite.org/windowfunctions.html#frame_specifications
defis:
  - affirmation: "`SUM(x) OVER ()` donne un cumul ligne après ligne."
    reponse: faux
    explication: "Sans `ORDER BY` dans `OVER`, c'est le total général sur chaque ligne."
    phrase: "`SUM(x) OVER (ORDER BY ...)` donne un cumul."
  - affirmation: "Avec des dates égales, le cumul par défaut les additionne ensemble."
    reponse: vrai
    explication: "`ROWS` au lieu de `RANGE` les sépare."
    phrase: "Oublier qu'à date égale, le cadre par défaut additionne les lignes ensemble : préciser `ROWS`."
---

## Définition

Un **cumul** (somme courante) ajoute à chaque ligne la valeur des lignes **précédentes** : `SUM(x) OVER (ORDER BY jour)`. C'est l'`ORDER BY` dans `OVER` qui le transforme en total progressif.

## Analogie

Le compteur kilométrique d'une voiture : chaque trajet s'ajoute aux précédents.

## En pratique

```sql
CREATE TABLE vente (jour TEXT, montant REAL);
INSERT INTO vente VALUES ('2026-12-01', 10), ('2026-12-02', 30), ('2026-12-03', 5);
SELECT jour, montant,
  SUM(montant) OVER (ORDER BY jour ROWS UNBOUNDED PRECEDING) AS cumul   -- 10, 40, 45
FROM vente;
```

## Pièges courants

- Oublier qu'à date égale, le cadre par défaut additionne les lignes ensemble : préciser `ROWS`.
- Oublier l'`ORDER BY` dans `OVER` : on obtient le total, pas le cumul.

## À retenir

- `SUM(x) OVER (ORDER BY ...)` donne un cumul.
- Sans `ORDER BY` dans `OVER`, on obtient le total partout.
