---
mot: FRAME
titre: FRAME (cadre de fenêtre)
niveau: 3
voir_aussi: [RANGE, ROWS, OVER]
docs:
  - titre: Documentation PostgreSQL – Fonctions de fenêtrage
    url: https://www.postgresql.org/docs/current/tutorial-window.html
defis:
  - affirmation: "Sans cadre explicite, ORDER BY traite chaque ligne séparément, même si elles ont la même valeur."
    reponse: faux
    explication: "Avec RANGE, les lignes à valeur égale sont traitées ensemble."
    phrase: "Sans cadre explicite, `ORDER BY` utilise `RANGE` : les lignes à valeur égale sont traitées ensemble."
  - affirmation: "ROWS et RANGE ne donnent pas toujours le même résultat avec des valeurs en double."
    reponse: vrai
    explication: "ROWS compte des lignes, RANGE compte des valeurs."
    phrase: "`ROWS` compte des lignes physiques ; `RANGE` compte des valeurs : avec des doublons, les résultats diffèrent."
---

## Définition

Le **cadre** (frame) d'une fonction de fenêtre indique quelles lignes de la partition sont prises en compte pour chaque ligne. `ROWS 2 PRECEDING` retient les deux lignes précédentes et la ligne courante.

## Analogie

Une moyenne glissante sur les trois derniers relevés de température : la fenêtre avance à chaque nouveau relevé. Elle ne voit que les lignes qu'on lui désigne.

## En pratique

```sql
CREATE TABLE vente (d TEXT, x INTEGER);
INSERT INTO vente VALUES ('01', 10), ('02', 20), ('03', 30), ('04', 40);

-- Somme glissante sur la ligne courante et les 2 précédentes
SELECT d, x,
  SUM(x) OVER (ORDER BY d ROWS 2 PRECEDING) AS somme3
FROM vente;
```

## Pièges courants

- Sans cadre explicite, `ORDER BY` utilise `RANGE` : les lignes à valeur égale sont traitées ensemble.
- `ROWS` compte des lignes physiques ; `RANGE` compte des valeurs : avec des doublons, les résultats diffèrent.

## À retenir

- `ROWS` compte des lignes ; `RANGE` compte des valeurs de l'`ORDER BY`.
- Écrire le cadre explicitement quand le résultat compte.
- `CURRENT ROW` désigne la ligne en cours de calcul.
