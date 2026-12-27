---
mot: UNDO
titre: UNDO
niveau: 3
voir_aussi: [REDO, ROLLBACK, COMMIT]
docs:
  - titre: Oracle – Documentation de la base de données
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/
defis:
  - affirmation: "Oracle stocke les anciennes valeurs dans un tablespace d'annulation (undo)."
    reponse: vrai
    explication: "Ces anciennes valeurs servent au ROLLBACK et à la lecture cohérente."
    phrase: "Un undo trop petit provoque ORA-01555 sur les longues lectures."
  - affirmation: "Le undo sert à accélérer les requêtes en gardant les lignes en cache."
    reponse: faux
    explication: "Le undo garde les anciennes valeurs pour annuler et lire de façon cohérente."
    phrase: "Il sert à annuler, pas à accélérer les lectures."
---

## Définition

Le **undo** conserve les anciennes valeurs des lignes modifiées, pour annuler une transaction (ROLLBACK) et offrir une lecture cohérente. Dans Oracle, il est stocké dans un tablespace dédié.

## Analogie

Le brouillon qu'on garde à côté d'une copie corrigée : on peut revenir à la version d'avant si besoin, et les lecteurs de l'époque voient le texte d'origine.

## En pratique

```text
# Oracle
ORA-01555: snapshot too old (undo tablespace trop petit)
```

## Pièges courants

- Un undo trop petit provoque ORA-01555 sur les longues lectures.
- PostgreSQL n'a pas de undo : il garde les anciennes versions dans la table (MVCC), à nettoyer par `VACUUM`.

## À retenir

- Le undo sert à annuler et à lire de façon cohérente.
- Il est dimensionné par un tablespace dédié, dans Oracle.
- Il sert à annuler, pas à accélérer les lectures.
