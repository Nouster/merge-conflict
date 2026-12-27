---
mot: RANGE
titre: Partitionnement par intervalles
niveau: 3
voir_aussi: [PARTITION, PRUNING, DATE]
docs:
  - titre: Documentation PostgreSQL – Partitionnement de tables
    url: https://www.postgresql.org/docs/current/ddl-partitioning.html
defis:
  - affirmation: "Dans une partition FROM … TO, la borne haute est incluse."
    reponse: faux
    explication: "La borne haute est exclue : une vente du 1er juillet n'est pas dans la partition de juin."
    phrase: "La borne haute est exclue (TO) : une vente du 1er juillet n'est pas dans la partition de juin."
  - affirmation: "PARTITION BY RANGE découpe une table en intervalles de valeurs sans chevauchement."
    reponse: vrai
    explication: "Chaque partition couvre une plage, comme une période de dates."
    phrase: "RANGE = intervalles, borne haute exclue."
---

## Définition

**`PARTITION BY RANGE`** découpe une table en **intervalles** de valeurs, dates ou nombres. Chaque partition couvre une plage, sans chevauchement avec les autres.

## Analogie

Des classeurs par mois : juin dans un classeur, juillet dans un autre. Un document n'est jamais rangé dans deux classeurs.

## En pratique

```text
CREATE TABLE vente (id INT, date_vente DATE)
  PARTITION BY RANGE (date_vente);

CREATE TABLE vente_2026_06 PARTITION OF vente
  FOR VALUES FROM ('2026-06-01') TO ('2026-07-01');
```

## Pièges courants

- La borne haute est exclue (TO) : une vente du 1er juillet n'est pas dans la partition de juin.
- Oublier de créer la partition du mois suivant : PostgreSQL refuse alors les lignes correspondantes.

## À retenir

- RANGE = intervalles, borne haute exclue.
- Une partition par période.
- Créer les futures partitions à l'avance.
