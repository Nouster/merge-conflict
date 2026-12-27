---
mot: NESTLOOP
titre: Nested Loop
niveau: 3
voir_aussi: [HASH, PLAN, INDEX]
docs:
  - titre: Documentation PostgreSQL – Planificateur et enable_nestloop
    url: https://www.postgresql.org/docs/current/runtime-config-query.html
defis:
  - affirmation: "Une jointure Nested Loop est toujours le mauvais choix."
    reponse: faux
    explication: "Pour une petite table filtrée, avec un index, c'est souvent le meilleur plan."
    phrase: "Penser que Nested Loop est toujours mauvais : pour une petite table filtrée, c'est le meilleur choix."
  - affirmation: "Une Nested Loop est efficace quand la table interne est petite ou indexée sur la clé de jointure."
    reponse: vrai
    explication: "Chaque recherche est alors rapide ; sans index, elle devient coûteuse."
    phrase: "Efficace avec index sur la clé de jointure."
---

## Définition

Une **Nested Loop** (boucle imbriquée) est une jointure où, pour **chaque ligne** d'une table, on cherche la correspondance dans l'autre. Elle est efficace si la seconde recherche est rapide, grâce à un index.

## Analogie

Chercher le numéro de chaque invité dans l'annuaire, un par un. Avec un annuaire indexé, la recherche est rapide ; sans index, il faut lire page par page.

## En pratique

```text
Nested Loop
  -> Seq Scan on client c
  -> Index Scan using idx_cmd_client on commande m
       Index Cond: (client_id = c.id)
```

## Pièges courants

- Penser que Nested Loop est toujours mauvais : pour une petite table filtrée, c'est le meilleur choix.
- Désactiver enable_nestloop pour tester un plan : c'est un diagnostic, pas une correction durable.

## À retenir

- Une boucle : pour chaque ligne externe, on cherche la correspondance.
- Efficace avec index sur la clé de jointure.
- Lire le plan avec EXPLAIN.
