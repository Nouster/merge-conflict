---
mot: LATCH
titre: LATCH
niveau: 3
voir_aussi: [LOCK, MUTEX, CONTENTION]
docs:
  - titre: SQL Server – sys.dm_os_wait_stats
    url: https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-views/sys-dm-os-wait-stats-transact-sql
defis:
  - affirmation: "Un latch protège une structure interne de la mémoire, pas les données d'une transaction."
    reponse: vrai
    explication: "Il dure quelques microsecondes et n'est pas lié à la transaction."
    phrase: "Un latch n'est pas relâché au COMMIT : il protège la mémoire, pas la transaction."
  - affirmation: "Un latch est un verrou posé sur une ligne et relâché au COMMIT."
    reponse: faux
    explication: "C'est un verrou de ligne. Le latch protège une structure mémoire, très brièvement."
    phrase: "Un latch n'est pas relâché au COMMIT : il protège la mémoire, pas la transaction."
---

## Définition

Un **latch** est un verrou très léger qui protège une structure interne de la mémoire (une page, un buffer) pendant quelques microsecondes. Il n'est pas lié aux transactions, contrairement au verrou posé sur une ligne ou une table.

## Analogie

La clé d'une cabine d'essayage : elle ne sert qu'à occuper la cabine le temps d'essayer, pas à réserver le magasin pour la journée.

## En pratique

```text
-- SQL Server : attente sur un latch de page
wait_type: PAGELATCH_EX
```

## Pièges courants

- Ne pas confondre avec un verrou de ligne : le latch n'est pas relâché au COMMIT.
- Un latch ne se règle pas avec `SET LOCK_TIMEOUT` : il est trop court pour être visible par l'application.

## À retenir

- Un latch protège la mémoire, pas la transaction.
- Il est très court, et invisible dans les verrous de ligne.
- Les attentes sur latch se lisent dans les statistiques d'attente du moteur.
- Un latch n'est pas relâché au COMMIT : il protège la mémoire, pas la transaction.
