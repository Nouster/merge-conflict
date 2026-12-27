---
mot: KEYSPACE
titre: KEYSPACE (espace de clés)
niveau: 3
voir_aussi: [SHARD, PARTITION, NODE]
docs:
  - titre: Documentation Apache Cassandra
    url: https://cassandra.apache.org/doc/latest/
defis:
  - affirmation: "Dans Cassandra, on fait des jointures entre tables comme en SQL classique."
    reponse: faux
    explication: "Cassandra n'a pas de jointures : on modélise une table par requête."
    phrase: "Cassandra n'a pas de jointures : on crée une table par requête, avec les données dupliquées si besoin."
  - affirmation: "Le facteur de réplication se règle par keyspace."
    reponse: vrai
    explication: "Toutes les tables du keyspace partagent ce réglage."
    phrase: "Le facteur de réplication se règle par keyspace, pas table par table."
---

## Définition

Un **keyspace** (espace de clés) regroupe les tables d'un cluster Cassandra et fixe leur réplication : combien de copies de chaque donnée, et sur quels nœuds. Il joue le rôle d'une base de données.

## Analogie

Une armoire à dossiers qui fixe combien de copies de chaque dossier doivent exister. Tous les classeurs rangés dedans suivent la même règle.

## En pratique

```text
-- Cassandra (CQL) : 3 copies de chaque donnée
CREATE KEYSPACE shop
  WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 3};
```

## Pièges courants

- Cassandra n'a pas de jointures : on crée une table par requête, avec les données dupliquées si besoin.
- Le facteur de réplication se règle par keyspace, pas table par table.

## À retenir

- Le keyspace se crée une fois, les tables s'y ajoutent.
- `replication_factor` fixe le nombre de copies de chaque donnée.
- Modéliser les tables selon les requêtes, pas selon les relations.
