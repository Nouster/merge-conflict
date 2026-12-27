---
mot: RELEASE
titre: RELEASE SAVEPOINT
niveau: 3
voir_aussi: [ROLLBACK, COMMIT]
docs:
  - titre: Documentation PostgreSQL – RELEASE SAVEPOINT
    url: https://www.postgresql.org/docs/current/sql-release-savepoint.html
defis:
  - affirmation: "RELEASE SAVEPOINT annule les modifications faites depuis le point de sauvegarde."
    reponse: faux
    explication: "Il retire seulement le point ; les modifications restent. Pour annuler, on utilise ROLLBACK TO SAVEPOINT."
    phrase: "Croire que RELEASE annule quelque chose : il valide le point, il ne défait rien (c'est ROLLBACK TO SAVEPOINT)."
  - affirmation: "RELEASE SAVEPOINT retire un point de sauvegarde sans annuler les modifications faites depuis."
    reponse: vrai
    explication: "Les modifications restent dans la transaction, validées avec le COMMIT final."
    phrase: "RELEASE SAVEPOINT retire le repère sans rien annuler."
---

## Définition

**`RELEASE SAVEPOINT`** supprime un **point de sauvegarde** posé dans une transaction. Les modifications faites depuis ce point sont conservées ; on ne peut simplement plus revenir à ce repère.

## Analogie

Un jeu vidéo avec point de sauvegarde : effacer le point ne fait pas perdre la progression. L'analogie s'arrête là : dans un jeu, on ne peut pas non plus revenir au point effacé.

## En pratique

```sql
CREATE TABLE stock (id INTEGER PRIMARY KEY, qte INTEGER);
INSERT INTO stock VALUES (1, 10);

BEGIN;
SAVEPOINT s1;
UPDATE stock SET qte = qte - 3 WHERE id = 1;
RELEASE SAVEPOINT s1;
COMMIT;
```

## Pièges courants

- Croire que RELEASE annule quelque chose : il valide le point, il ne défait rien (c'est ROLLBACK TO SAVEPOINT).
- Oublier que COMMIT valide tout, avec ou sans savepoint.

## À retenir

- SAVEPOINT pose un repère dans la transaction.
- ROLLBACK TO SAVEPOINT revient à ce repère.
- RELEASE SAVEPOINT retire le repère sans rien annuler.
