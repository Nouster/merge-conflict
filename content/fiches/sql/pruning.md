---
mot: PRUNING
titre: Élagage de partitions (pruning)
niveau: 3
voir_aussi: [PARTITION, RANGE, EXPLAIN]
docs:
  - titre: Documentation PostgreSQL – Partitionnement de tables
    url: https://www.postgresql.org/docs/current/ddl-partitioning.html
defis:
  - affirmation: "Le pruning fonctionne quelle que soit la condition, même sur une fonction de la colonne."
    reponse: faux
    explication: "Une condition qui enveloppe la colonne dans une fonction empêche souvent l'élagage."
    phrase: "Une condition qui enveloppe la colonne dans une fonction empêche souvent le pruning."
  - affirmation: "Filtrer directement sur la colonne de partition permet au moteur d'écarter les partitions inutiles."
    reponse: vrai
    explication: "Le moteur sait alors quelles partitions peuvent contenir les lignes demandées."
    phrase: "Filtrer directement sur la colonne de partition."
---

## Définition

Le **pruning** (élagage) est le fait pour le moteur d'**ignorer les partitions** qui ne peuvent pas contenir les lignes demandées. Une requête sur un mois ne lit que la partition de ce mois.

## Analogie

Chercher une facture de mars dans des classeurs rangés par mois : on n'ouvre que le classeur de mars. Si la question porte sur toute l'année, il faut ouvrir tous les classeurs.

## En pratique

```text
Append  (subplans removed: 11)
  -> Seq Scan on vente_2026_06 v
```

Le plan montre les partitions écartées : ici, onze ont été ignorées.

## Pièges courants

- Une condition qui enveloppe la colonne dans une fonction empêche souvent le pruning.
- Partitionner une petite table : la gestion coûte plus que le gain.

## À retenir

- Partitionner par la colonne de filtrage fréquent, souvent une date.
- Filtrer directement sur la colonne de partition.
- EXPLAIN montre les partitions écartées.
