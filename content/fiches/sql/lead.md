---
mot: LEAD
titre: LEAD
niveau: 3
voir_aussi: [LAG, OVER, DATE]
docs:
  - titre: Documentation SQLite – Fonctions de fenêtre intégrées
    url: https://www.sqlite.org/windowfunctions.html#built_in_window_functions
defis:
  - affirmation: "`LEAD` lit la ligne précédente."
    reponse: faux
    explication: "Elle lit la suivante ; `LAG` lit la précédente."
    phrase: "`LEAD` lit la ligne suivante, `LAG` la précédente."
  - affirmation: "`LEAD(x, 2)` regarde deux lignes plus loin."
    reponse: vrai
    explication: "Le second argument est le décalage."
    phrase: "`LEAD(x, 2)` regarde deux lignes plus loin."
---

## Définition

**`LEAD(colonne)`** lit la valeur de la **ligne suivante** dans l'ordre de la fenêtre. On s'en sert pour calculer une durée jusqu'à l'événement suivant.

## Analogie

Regarder l'arrêt suivant sur la ligne de bus pour savoir combien de temps il reste.

## En pratique

```sql
CREATE TABLE etape (nom TEXT, heure TEXT);
INSERT INTO etape VALUES ('départ', '08:00'), ('pause', '10:30'), ('arrivée', '12:00');
SELECT nom, heure, LEAD(heure) OVER (ORDER BY heure) AS suivante
FROM etape;   -- 10:30, 12:00, NULL
```

## Pièges courants

- Oublier que la dernière ligne n'a pas de suivante.
- La confondre avec `LAG`.

## À retenir

- `LEAD` lit la ligne suivante, `LAG` la précédente.
- `LEAD(x, 2)` regarde deux lignes plus loin.
