---
mot: EXCLUSIVE
titre: EXCLUSIVE
niveau: 3
voir_aussi: ["LOCK", "COMMIT", "CONCURRENCY"]
docs:
  - titre: "Documentation PostgreSQL – Verrouillage explicite"
    url: https://www.postgresql.org/docs/current/explicit-locking.html
defis:
  - affirmation: "Un verrou `ACCESS EXCLUSIVE` bloque seulement les écritures, pas les lectures."
    reponse: faux
    explication: "Ce mode est le plus fort : il bloque aussi les `SELECT`."
    phrase: "Il bloque aussi les lectures."
  - affirmation: "`ACCESS EXCLUSIVE` est le mode de verrou le plus fort de PostgreSQL."
    reponse: vrai
    explication: "Il ne laisse passer aucune autre transaction sur la table."
    phrase: "`ACCESS EXCLUSIVE` est le mode le plus fort."
---

## Définition

**`EXCLUSIVE`** désigne ici un mode de verrou de table dans PostgreSQL. Le mode **`ACCESS EXCLUSIVE`** est le plus fort : il **bloque aussi les lectures** tant que la transaction n'est pas terminée.

## Analogie

Fermer une salle de réunion pour travaux : personne n'entre, ni pour écrire ni pour lire, tant que les travaux durent.

## En pratique

```text
BEGIN;
LOCK TABLE client IN ACCESS EXCLUSIVE MODE;  -- personne ne lit ni n'écrit client
-- ... travaux de migration ...
COMMIT;
```

## Pièges courants

- Croire qu'un `ACCESS EXCLUSIVE` ne bloque que les écritures : il bloque aussi les lectures.
- Garder une transaction ouverte avec un verrou fort : toute l'application attend.

## À retenir

- Il bloque aussi les lectures.
- `ACCESS EXCLUSIVE` est le mode le plus fort.
- `ACCESS EXCLUSIVE` = le plus fort.
- Il bloque lectures et écritures.
