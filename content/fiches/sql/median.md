---
mot: MEDIAN
titre: Médiane
niveau: 3
voir_aussi: [AVG, COUNT, ORDER]
docs:
  - titre: Documentation PostgreSQL – Fonctions d'agrégat
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "AVG(salaire) donne la médiane des salaires."
    reponse: faux
    explication: "AVG calcule la moyenne ; la médiane est la valeur du milieu après tri."
    phrase: "Calculer la médiane avec AVG : c'est la moyenne, pas la médiane."
  - affirmation: "La médiane résiste mieux aux valeurs extrêmes que la moyenne."
    reponse: vrai
    explication: "Un très gros salaire fait monter la moyenne, mais pas la médiane."
    phrase: "Moins sensible aux extrêmes que la moyenne."
---

## Définition

La **médiane** est la valeur qui coupe les données en deux : la moitié est en dessous, l'autre moitié au-dessus. Elle est **moins sensible aux valeurs extrêmes** que la moyenne.

## Analogie

Une file de coureurs classés par temps : le coureur du milieu, ni le premier ni le dernier. Avec un nombre pair de coureurs, il n'y a pas de milieu unique.

## En pratique

```text
SELECT percentile_cont(0.5) WITHIN GROUP (ORDER BY salaire)
FROM employe;
```

## Pièges courants

- Calculer la médiane avec AVG : c'est la moyenne, pas la médiane.
- MySQL et SQLite n'ont pas de fonction percentile_cont : il faut trier et prendre la valeur du milieu.

## À retenir

- Médiane = valeur du milieu après tri.
- Moins sensible aux extrêmes que la moyenne.
- Pour un nombre pair de valeurs, percentile_cont interpole entre les deux du milieu.
