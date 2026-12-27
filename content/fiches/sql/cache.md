---
mot: CACHE
titre: CACHE (tampon)
niveau: 3
voir_aussi: [BOTTLENECK, PLAN, LATENCY]
docs:
  - titre: Documentation PostgreSQL – Utiliser EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "Si le taux de cache est bon, la requête est forcément rapide."
    reponse: faux
    explication: "Le calcul, le tri ou le réseau peuvent rester lents même en mémoire."
    phrase: "Un bon taux de cache ne suffit pas : une requête lente peut manquer de temps de calcul ou de tri, même si tout est en mémoire."
  - affirmation: "La première exécution d'une requête est souvent plus lente que les suivantes."
    reponse: vrai
    explication: "Le cache est vide au départ : les pages doivent être lues sur le disque."
    phrase: "La première exécution est souvent plus lente que les suivantes, car le cache est encore vide (cache froid)."
---

## Définition

Le **cache** (tampon) garde en mémoire les pages de données déjà lues, pour éviter de relire le disque. PostgreSQL note `shared hit` quand une page vient de la mémoire, et `read` quand elle vient du disque.

## Analogie

Les ingrédients les plus utilisés posés sur le plan de travail plutôt que rangés au garde-manger. Le plan de travail a une taille limitée, comme la mémoire.

## En pratique

```text
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM client WHERE id = 1;
-- Index Scan ... (actual time=0.02..0.02 rows=1 loops=1)
--   Buffers: shared hit=9
```

## Pièges courants

- Un bon taux de cache ne suffit pas : une requête lente peut manquer de temps de calcul ou de tri, même si tout est en mémoire.
- La première exécution est souvent plus lente que les suivantes, car le cache est encore vide (cache froid).

## À retenir

- `shared hit` : page lue depuis la mémoire ; `read` : page lue sur le disque.
- Mesurer avec `EXPLAIN (ANALYZE, BUFFERS)`, pas au jugé.
- Lancer la requête deux fois avant de conclure, pour ne pas mesurer un cache froid.
