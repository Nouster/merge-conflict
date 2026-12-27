---
mot: CURRENT
titre: CURRENT
niveau: 3
voir_aussi: ["DATETIME", "TIMEZONE", "TIMESTAMP"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions date et heure"
    url: https://www.postgresql.org/docs/current/functions-datetime.html
defis:
  - affirmation: "`CURRENT_TIMESTAMP` donne l'heure exacte de chaque instruction, même dans une transaction longue."
    reponse: faux
    explication: "Dans PostgreSQL, il garde l'heure du début de la transaction."
    phrase: "Dans PostgreSQL, `CURRENT_TIMESTAMP` garde l'heure du début de la transaction."
  - affirmation: "`CURRENT_TIMESTAMP` s'écrit sans parenthèses."
    reponse: vrai
    explication: "C'est la forme de la norme SQL ; `now()` est l'équivalent PostgreSQL."
    phrase: "`CURRENT_TIMESTAMP` s'écrit sans parenthèses."
---

## Définition

**`CURRENT_TIMESTAMP`** renvoie la date et l'heure courantes. Dans PostgreSQL, la valeur correspond au **début de la transaction**, pas à l'instant de chaque instruction.

## Analogie

Une horloge fixée au moment où l'on a ouvert le dossier : elle n'avance pas pendant le traitement.

## En pratique

```text
BEGIN;
SELECT CURRENT_TIMESTAMP;   -- heure du début de la transaction
-- ... traitements longs ...
SELECT CURRENT_TIMESTAMP;   -- même valeur dans PostgreSQL
COMMIT;
```

## Pièges courants

- Penser que `CURRENT_TIMESTAMP` change à chaque instruction dans une longue transaction.
- Stocker une date sans fuseau horaire quand l'application en a besoin : le décalage est perdu.

## À retenir

- Dans PostgreSQL, `CURRENT_TIMESTAMP` garde l'heure du début de la transaction.
- `CURRENT_TIMESTAMP` s'écrit sans parenthèses.
- `CURRENT_TIMESTAMP` = début de la transaction (PostgreSQL).
- Sans parenthèses.
