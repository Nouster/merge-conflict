---
mot: CDC
titre: CDC
niveau: 3
voir_aussi: [WAL, REPLICATION]
docs:
  - titre: Debezium – Documentation de référence
    url: https://debezium.io/documentation/reference/stable/
defis:
  - affirmation: "La CDC lit les changements dans le journal de la base."
    reponse: vrai
    explication: "Le journal liste chaque INSERT, UPDATE et DELETE : pas besoin de relire les tables."
    phrase: "La CDC lit les changements dans le journal."
  - affirmation: "La CDC relit toute la table à chaque synchronisation."
    reponse: faux
    explication: "Relire toute la table est un instantané, pas de la CDC."
    phrase: "Elle ne relit pas la table : elle suit le journal."
---

## Définition

La **CDC** (Change Data Capture) capture chaque modification d'une base (INSERT, UPDATE, DELETE) en lisant son journal, puis la transmet à d'autres systèmes. On obtient un flux d'événements, sans relire les tables.

## Analogie

Un greffier qui recopie chaque acte signé au registre, au lieu de refaire le recensement de la ville chaque matin.

## En pratique

```text
# Debezium lit le WAL de PostgreSQL
# et publie chaque changement sur Kafka
postgres -> debezium -> kafka
```

## Pièges courants

- Lire le journal suppose qu'il est activé pour le décodage logique (`wal_level = logical` dans PostgreSQL).
- Elle ne se contente pas de copier la table : elle suit chaque changement, ligne par ligne, dans l'ordre.

## À retenir

- La CDC lit les changements dans le journal de la base.
- Elle publie un flux d'événements, pas un instantané.
- Le journal (WAL en PostgreSQL) est la source.
- La CDC lit les changements dans le journal.
- Elle ne relit pas la table : elle suit le journal.
