---
mot: REDO
titre: REDO
niveau: 3
voir_aussi: ["UNDO", "WAL", "COMMIT"]
docs:
  - titre: "Documentation MySQL – Journal de reprise (redo log)"
    url: https://dev.mysql.com/doc/refman/8.0/en/innodb-redo-log.html
defis:
  - affirmation: "Le redo log sert à annuler une transaction non validée."
    reponse: faux
    explication: "C'est le rôle de l'undo ; le redo rejoue les écritures."
    phrase: "Le redo log rejoue les écritures validées."
  - affirmation: "Le redo log permet de rejouer les écritures validées après un arrêt brutal."
    reponse: vrai
    explication: "Il garantit la durabilité des transactions validées."
    phrase: "Le redo log rejoue les écritures validées."
---

## Définition

Le **redo log** (journal de reprise) de MySQL InnoDB **note les modifications avant leur écriture dans les fichiers de données**. Après un arrêt brutal, il permet de **rejouer les écritures validées**. Avant MySQL 8.0.30, il était stocké dans les fichiers `ib_logfile`.

## Analogie

Le brouillon d'un cahier : si le bureau s'éteint, on recopie ce qui était noté.

## En pratique

```text
-- MySQL InnoDB
innodb_redo_log_capacity = 1G   -- MySQL 8.0.30 et plus ; avant : innodb_log_file_size
```

## Pièges courants

- Confondre redo et undo : le redo rejoue ce qui était validé, l'undo annule ce qui ne l'était pas.
- Dimensionner un redo log trop petit : InnoDB vide souvent ses données et les écritures ralentissent.

## À retenir

- Le redo log rejoue les écritures validées.
- Redo = rejouer les écritures validées.
- Undo = annuler.
- Propre à MySQL InnoDB ; PostgreSQL parle de WAL.
