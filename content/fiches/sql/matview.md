---
mot: MATVIEW
titre: MATVIEW
niveau: 3
voir_aussi: [VIEW, REFRESH, MATERIAL]
docs:
  - titre: PostgreSQL – CREATE MATERIALIZED VIEW
    url: https://www.postgresql.org/docs/current/sql-creatematerializedview.html
defis:
  - affirmation: "Une vue matérialisée peut renvoyer des données périmées."
    reponse: vrai
    explication: "Elle garde le résultat du dernier REFRESH, pas les écritures récentes."
    phrase: "Elle reflète le dernier REFRESH, pas les écritures récentes."
  - affirmation: "Une vue matérialisée se met à jour à chaque écriture dans les tables source."
    reponse: faux
    explication: "Il faut lancer REFRESH MATERIALIZED VIEW pour la recalculer."
    phrase: "Elle reflète le dernier REFRESH, pas les écritures récentes."
---

## Définition

Une **vue matérialisée** stocke le résultat d'une requête. Elle ne se met pas à jour toute seule : `REFRESH MATERIALIZED VIEW` la recalcule. Elle est rapide à lire, mais peut être périmée.

## Analogie

Une photo prise à l'ouverture de la boutique : elle est exacte à 9 h, et le reste de la journée il faut en reprendre une pour voir les ventes récentes.

## En pratique

```text
-- PostgreSQL
CREATE MATERIALIZED VIEW ventes_mois AS
SELECT mois, SUM(montant) FROM vente GROUP BY mois;

REFRESH MATERIALIZED VIEW ventes_mois;
```

## Pièges courants

- Une vue matérialisée peut être périmée : elle reflète le dernier REFRESH, pas les écritures récentes.
- Une vue simple (`VIEW`) relance sa requête à chaque lecture ; la vue matérialisée ne le fait pas.

## À retenir

- Elle stocke un résultat, contrairement à une vue simple.
- `REFRESH MATERIALIZED VIEW` la recalcule.
- Elle convient aux agrégats lourds lus souvent.
- Elle reflète le dernier REFRESH, pas les écritures récentes.
