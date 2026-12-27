---
mot: NOW
titre: NOW
niveau: 2
voir_aussi: [DATE, TIMEZONE]
docs:
  - titre: Documentation PostgreSQL – fonctions de date et d'heure
    url: https://www.postgresql.org/docs/current/functions-datetime.html
defis:
  - affirmation: "NOW() renvoie une heure différente à chaque appel dans une même transaction."
    reponse: faux
    explication: "Dans PostgreSQL, NOW() garde la valeur du début de la transaction."
    phrase: "Croire que deux `NOW()` dans une même transaction donnent deux heures différentes : ils donnent la même valeur."
  - affirmation: "CURRENT_TIMESTAMP fonctionne à la fois dans SQLite et PostgreSQL."
    reponse: vrai
    explication: "C'est la forme standard de l'instant courant, que NOW() remplace dans PostgreSQL."
    phrase: "`CURRENT_TIMESTAMP` est la version standard, reconnue par SQLite comme par PostgreSQL."
---

## Définition

**`NOW()`** (PostgreSQL, MySQL) donne l'instant courant. Dans PostgreSQL, c'est l'instant du début de la transaction, pas celui de chaque instruction.

## Analogie

L'heure affichée au début d'une réunion : elle reste la même pendant toute la séance.

## En pratique

```text
-- PostgreSQL
SELECT NOW();
-- résultat : 2026-12-26 10:00:00+01 (l'heure du début de la transaction)
```

## Pièges courants

- Croire que deux `NOW()` dans une même transaction donnent deux heures différentes : ils donnent la même valeur.
- Utiliser `NOW()` dans SQLite : la fonction n'existe pas, on écrit `CURRENT_TIMESTAMP`.

## À retenir

- `CURRENT_TIMESTAMP` est la version standard, reconnue par SQLite comme par PostgreSQL.
- `NOW()` reste la forme courte de PostgreSQL et MySQL.
- Pour un test, fixer la date plutôt que d'utiliser l'heure courante.
