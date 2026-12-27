---
mot: COST
titre: COST (coût estimé)
niveau: 3
voir_aussi: [PLAN, ESTIMATE, OPTIMIZER]
docs:
  - titre: Documentation PostgreSQL – Utiliser EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "Un coût de 8.31 correspond à 8 millisecondes d'exécution."
    reponse: faux
    explication: "Le coût est une unité du planificateur, pas un temps."
    phrase: "Le coût n'est pas un temps : 8.31 ne veut pas dire 8 millisecondes ; seul le classement entre plans compte."
  - affirmation: "Un coût faible peut coexister avec une requête lente."
    reponse: vrai
    explication: "Si le planificateur s'est trompé sur le nombre de lignes, son estimation de coût est fausse."
    phrase: "Un coût faible peut donner une requête lente si le planificateur s'est trompé sur le nombre de lignes."
---

## Définition

Le **coût** (cost) est une estimation, en unités arbitraires, que le planificateur calcule pour chaque étape d'un plan. Il sert à comparer des plans et à choisir le moins cher.

## Analogie

Le devis d'un artisan : une estimation chiffrée avant les travaux. Elle peut être fausse si le chantier réserve des surprises.

## En pratique

```text
EXPLAIN SELECT * FROM client WHERE id = 1;
-- Index Scan using client_pkey on client  (cost=0.29..8.31 rows=1 width=40)
-- cost : démarrage 0.29, total 8.31 (unités du planificateur, pas des millisecondes)
```

## Pièges courants

- Le coût n'est pas un temps : 8.31 ne veut pas dire 8 millisecondes ; seul le classement entre plans compte.
- Un coût faible peut donner une requête lente si le planificateur s'est trompé sur le nombre de lignes.

## À retenir

- Le second nombre de `cost=…` est le coût total estimé.
- Pour un temps réel, utiliser `EXPLAIN ANALYZE`.
- Un coût ne se compare qu'entre plans d'une même requête sur une même base.
