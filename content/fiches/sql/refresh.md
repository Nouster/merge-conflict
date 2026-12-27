---
mot: REFRESH
titre: REFRESH (rafraîchissement d'une vue matérialisée)
niveau: 3
voir_aussi: [VIEW, CACHE, MATVIEW]
docs:
  - titre: Documentation PostgreSQL – REFRESH MATERIALIZED VIEW
    url: https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html
defis:
  - affirmation: "Une vue matérialisée se met à jour à chaque modification des tables sources."
    reponse: faux
    explication: "Elle ne se met à jour qu'au REFRESH : entre-temps, elle peut être périmée."
    phrase: "Une vue matérialisée n'est jamais à jour toute seule : sans rafraîchissement programmé, elle donne des données anciennes."
  - affirmation: "REFRESH … CONCURRENTLY demande un index UNIQUE sur la vue."
    reponse: vrai
    explication: "Cet index permet de recalculer sans bloquer les lectures."
    phrase: "`REFRESH … CONCURRENTLY` laisse lire la vue pendant le calcul, mais demande un index `UNIQUE`."
---

## Définition

**`REFRESH MATERIALIZED VIEW`** recalcule le contenu stocké d'une vue matérialisée à partir de ses tables sources. Entre deux rafraîchissements, la vue peut donner des données anciennes.

## Analogie

Un tableau d'affichage imprimé chaque matin : il reflète la situation de 8 h, pas celle de midi.

## En pratique

```text
-- PostgreSQL : vue matérialisée des clients par ville
CREATE MATERIALIZED VIEW stats AS
  SELECT ville, COUNT(*) AS nb FROM client GROUP BY ville;

REFRESH MATERIALIZED VIEW stats;
```

## Pièges courants

- Une vue matérialisée n'est jamais à jour toute seule : sans rafraîchissement programmé, elle donne des données anciennes.
- `REFRESH … CONCURRENTLY` laisse lire la vue pendant le calcul, mais demande un index `UNIQUE`.

## À retenir

- `REFRESH MATERIALIZED VIEW` relance un calcul complet.
- Une vue matérialisée accélère les lectures au prix de la fraîcheur.
- PostgreSQL ne rafraîchit pas automatiquement une vue matérialisée : il faut le planifier.
