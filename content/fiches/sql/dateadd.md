---
mot: DATEADD
titre: DATEADD
niveau: 2
voir_aussi: [DATE, INTERVAL, TIMEZONE]
docs:
  - titre: Documentation Microsoft – DATEADD
    url: https://learn.microsoft.com/en-us/sql/t-sql/functions/dateadd-transact-sql
defis:
  - affirmation: "« `DATEADD` existe dans SQLite. »"
    reponse: faux
    explication: "SQLite n'a pas de fonction DATEADD."
    phrase: "SQLite n'a pas de fonction `DATEADD` : il faut `date(...)` avec un texte comme `'+7 days'`."
  - affirmation: "« `DATEADD(DAY, 7, date)` ajoute sept jours à la date. »"
    reponse: vrai
    explication: "L'ordre des arguments est : unité, nombre, date."
    phrase: "`DATEADD(DAY, 7, date)` ajoute sept jours à la date."
---

## Définition

**`DATEADD(unité, nombre, date)`** ajoute une durée à une date, en SQL Server. L'unité (`DAY`, `MONTH`, `YEAR`…) indique ce qui est compté.

## Analogie

Repousser un rendez-vous de sept jours dans l'agenda : on garde la même heure, on change seulement la date.

## En pratique

```text
-- SQL Server
SELECT DATEADD(DAY, 7, '2026-03-01');  -- 2026-03-08
```

## Pièges courants

- SQLite n'a pas de fonction `DATEADD` : il faut `date(...)` avec un texte comme `'+7 days'`.
- Mettre les arguments dans un autre ordre : l'unité vient en premier, la date en dernier.

## À retenir

- `DATEADD(DAY, 7, date)` ajoute sept jours à la date.
- MySQL écrit `DATE_ADD(date, INTERVAL 7 DAY)` ; PostgreSQL écrit `date + INTERVAL '7 days'`.
- Une date ajoutée reste une date : seule la valeur change.
