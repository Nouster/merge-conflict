---
mot: INTERVAL
titre: INTERVAL
niveau: 2
voir_aussi: [DATEADD, DATE, TIMEZONE]
docs:
  - titre: Documentation PostgreSQL – types date et heure
    url: https://www.postgresql.org/docs/current/datatype-datetime.html
defis:
  - affirmation: "« Un `INTERVAL` représente un instant précis, comme une date. »"
    reponse: faux
    explication: "Un INTERVAL est une durée, sans point de départ."
    phrase: "Un `INTERVAL` représente une durée, pas un instant précis."
  - affirmation: "« Ajouter `INTERVAL '3 days'` à `2026-03-01 10:00` donne le 4 mars à 10 h. »"
    reponse: vrai
    explication: "Trois jours après le 1er mars à 10 h, c'est le 4 mars à 10 h."
    phrase: "Ajouter `INTERVAL '3 days'` à `2026-03-01 10:00` donne le 4 mars à 10 h."
---

## Définition

Le type **`INTERVAL`** représente une **durée** (3 jours, 2 heures), et non un instant. Ajouté à une date ou à une heure, il la décale.

## Analogie

« Dans trois jours » : la durée est connue, mais la date d'arrivée dépend du jour de départ.

## En pratique

```text
-- PostgreSQL
SELECT TIMESTAMP '2026-03-01 10:00' + INTERVAL '3 days' AS echeance;  -- 2026-03-04 10:00
```

## Pièges courants

- Un `INTERVAL` représente une durée, pas un instant précis. `3 days` n'est pas une date.
- Reprendre la syntaxe d'un autre SGBD : MySQL écrit `DATE_ADD(date, INTERVAL 3 DAY)`.

## À retenir

- Ajouter `INTERVAL '3 days'` à `2026-03-01 10:00` donne le 4 mars à 10 h.
- Une durée s'ajoute ou se soustrait à une date ; elle ne désigne aucun jour précis.
- PostgreSQL le stocke comme type ; MySQL l'utilise surtout dans des expressions de date.
