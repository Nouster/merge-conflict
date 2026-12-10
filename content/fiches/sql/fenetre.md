---
mot: FENETRE
titre: Fonction de fenêtre
niveau: 3
voir_aussi: [OVER, PARTITION, WINDOW, RANK]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre
    url: https://www.sqlite.org/windowfunctions.html
defis:
  - affirmation: "Une fonction de fenêtre réduit le résultat à une ligne par groupe."
    reponse: faux
    explication: "Elle garde chaque ligne et ajoute un calcul à côté."
    phrase: "Une fonction de fenêtre garde chaque ligne et ajoute un calcul."
  - affirmation: "On peut utiliser une fonction de fenêtre dans `SELECT` et `ORDER BY`, pas dans `WHERE`."
    reponse: vrai
    explication: "Pour filtrer dessus, on passe par une sous-requête."
    phrase: "Filtrer dans `WHERE` sur une fonction de fenêtre : refusé, on passe par une sous-requête."
---

## Définition

Une **fonction de fenêtre** calcule sur un **ensemble de lignes voisines** (la fenêtre) **sans les fusionner** : chaque ligne garde sa place et reçoit son résultat. Elle s'écrit avec **`OVER`**.

## Analogie

Une moyenne de classe affichée sur chaque bulletin : chaque élève garde son bulletin, avec la moyenne à côté.

## En pratique

```sql
CREATE TABLE note (eleve TEXT, valeur REAL);
INSERT INTO note VALUES ('Ada', 16), ('Alan', 12), ('Grace', 14);
SELECT eleve, valeur, AVG(valeur) OVER () AS moyenne_classe FROM note;
-- pour filtrer sur une fenêtre : sous-requête
SELECT eleve FROM (SELECT eleve, RANK() OVER (ORDER BY valeur DESC) AS r FROM note) WHERE r = 1;
```

## Pièges courants

- Filtrer dans `WHERE` sur une fonction de fenêtre : refusé, on passe par une sous-requête.
- Croire qu'elle réduit les lignes comme `GROUP BY`.

## À retenir

- Une fonction de fenêtre garde chaque ligne et ajoute un calcul.
- Elle s'écrit avec `OVER`.
