---
mot: SPILL
titre: SPILL (débordement sur disque)
niveau: 3
voir_aussi: [BOTTLENECK, CACHE, COST]
docs:
  - titre: Documentation PostgreSQL – Ressources mémoire
    url: https://www.postgresql.org/docs/current/runtime-config-resource.html
defis:
  - affirmation: "Un débordement sur disque modifie le résultat de la requête."
    reponse: faux
    explication: "Il ralentit la requête, mais ne change pas son résultat."
    phrase: "Un débordement ne change pas le résultat : il ne se voit que dans le plan (`EXPLAIN ANALYZE`)."
  - affirmation: "Augmenter work_mem globalement peut saturer la mémoire du serveur."
    reponse: vrai
    explication: "Chaque opération de chaque connexion peut utiliser cette mémoire."
    phrase: "Augmenter `work_mem` globalement peut saturer la mémoire : chaque opération de chaque connexion peut en prendre sa part."
---

## Définition

Un **débordement** (spill) a lieu quand un tri ou un hachage ne tient pas dans la mémoire allouée : le SGBD écrit des données temporaires sur disque, ce qui ralentit la requête. Le plan `EXPLAIN ANALYZE` le montre.

## Analogie

Une table de travail trop petite : les papiers qui ne tiennent plus sont posés par terre, et il faut les ramasser à chaque fois.

## En pratique

```text
-- PostgreSQL : extrait d'un EXPLAIN ANALYZE
Hash  (actual time=… rows=…)
  Buckets: 1024  Batches: 8  Disk: 40MB
  -- Batches > 1 : le hachage a débordé sur disque
```

## Pièges courants

- Augmenter `work_mem` globalement peut saturer la mémoire : chaque opération de chaque connexion peut en prendre sa part.
- Un débordement ne change pas le résultat : il ne se voit que dans le plan (`EXPLAIN ANALYZE`).

## À retenir

- `Batches` supérieur à 1 dans le plan : le hachage a débordé.
- `work_mem` règle la mémoire par opération, dans PostgreSQL.
- Corriger d'abord la requête ou l'index avant d'augmenter la mémoire.
