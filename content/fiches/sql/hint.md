---
mot: HINT
titre: Indice d'optimiseur (hint)
niveau: 3
voir_aussi: [INDEX, PLAN, OPTIMIZER]
docs:
  - titre: Oracle – Référence SQL
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/index.html
defis:
  - affirmation: "Un hint force l'optimiseur à suivre le plan choisi, même si ce n'est plus le meilleur."
    reponse: vrai
    explication: "Le hint court-circuite le choix de l'optimiseur, ce qui peut devenir mauvais après une montée des données."
    phrase: "Un hint force un choix à l'optimiseur."
  - affirmation: "PostgreSQL accepte les hints /*+ … */ comme Oracle, sans extension."
    reponse: faux
    explication: "PostgreSQL n'a pas de hints intégrés : il faut une extension comme pg_hint_plan."
    phrase: "PostgreSQL n'a pas de hints intégrés : c'est une extension (pg_hint_plan)."
---

## Définition

Un **hint** (indice) est une directive donnée à l'**optimiseur** pour lui imposer un choix, par exemple utiliser un index précis. Il court-circuite le raisonnement du moteur : à manier avec prudence.

## Analogie

Un GPS qui impose une route : utile si vous connaissez un raccourci, dangereux si la route est fermée entre-temps.

## En pratique

```text
SELECT /*+ INDEX(c idx_client_ville) */ *
FROM client c
WHERE ville = 'Lyon';
```

## Pièges courants

- Forcer un index alors que l'optimiseur avait raison : après une montée des données, le plan forcé devient mauvais.
- Ajouter des hints partout au lieu de corriger les statistiques (ANALYZE) ou l'index.

## À retenir

- Un hint force un choix à l'optimiseur.
- C'est un dernier recours, après les statistiques et les index.
- La syntaxe dépend du moteur : PostgreSQL n'a pas de hints intégrés : c'est une extension (pg_hint_plan).
