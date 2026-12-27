---
mot: DATEDIFF
titre: DATEDIFF
niveau: 3
voir_aussi: [DATEADD, DATE, EXTRACT]
docs:
  - titre: SQL Server – DATEDIFF
    url: https://learn.microsoft.com/en-us/sql/t-sql/functions/datediff-transact-sql
defis:
  - affirmation: "SQL Server écrit DATEDIFF avec l'unité d'abord, puis le début et la fin."
    reponse: vrai
    explication: "DATEDIFF(day, debut, fin) : l'unité vient en premier."
    phrase: "SQL Server écrit DATEDIFF(unité, début, fin)."
  - affirmation: "MySQL et SQL Server écrivent DATEDIFF avec les mêmes arguments."
    reponse: faux
    explication: "MySQL prend (fin, début) et ne prend pas d'unité."
    phrase: "MySQL prend (fin, début) et ne prend pas d'unité."
---

## Définition

**`DATEDIFF`** calcule l'écart entre deux dates. Sa syntaxe dépend du moteur : SQL Server attend une unité (`day`, `month`…) puis le début et la fin, alors que MySQL renvoie directement un nombre de jours.

## Analogie

Compter les jours entre deux rendez-vous sur un agenda : il faut savoir si l'on compte depuis le premier ou jusqu'au second, et dans quelle unité.

## En pratique

```text
-- SQL Server
SELECT DATEDIFF(day, '2026-01-01', '2026-03-01');  -- 59

-- MySQL : DATEDIFF(fin, début), en jours uniquement
SELECT DATEDIFF('2026-03-01', '2026-01-01');       -- 59
```

## Pièges courants

- MySQL prend (fin, début) et ne prend pas d'unité : l'ordre des dates est inversé par rapport à SQL Server.
- SQLite et PostgreSQL n'ont pas de `DATEDIFF` : on soustrait les dates, ou on utilise `EXTRACT`.

## À retenir

- SQL Server : `DATEDIFF(unité, début, fin)`.
- Vérifier la signature du moteur avant de copier une requête.
- Un écart en jours se lit différemment selon le moteur.
- SQL Server écrit DATEDIFF(unité, début, fin).
- MySQL prend (fin, début) et ne prend pas d'unité.
