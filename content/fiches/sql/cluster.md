---
mot: CLUSTER
titre: CLUSTER (réorganisation physique)
niveau: 3
voir_aussi: [INDEX, REINDEX, SEEK]
docs:
  - titre: Documentation PostgreSQL – CLUSTER
    url: https://www.postgresql.org/docs/current/sql-cluster.html
defis:
  - affirmation: "CLUSTER peut être lancé sans bloquer les lectures sur la table."
    reponse: faux
    explication: "Il pose un verrou exclusif pendant toute la réécriture."
    phrase: "`CLUSTER` pose un verrou exclusif sur la table pendant toute la réécriture : les lectures et écritures attendent."
  - affirmation: "L'ordre obtenu par CLUSTER se dégrade au fil des nouvelles lignes."
    reponse: vrai
    explication: "Les nouvelles lignes ne sont pas rangées automatiquement : il faut relancer CLUSTER."
    phrase: "Ce n'est pas un index : il faut un index existant, et l'ordre se dégrade au fil des nouvelles lignes."
---

## Définition

**`CLUSTER`** réécrit une table dans l'ordre d'un de ses index, pour que des lignes voisines dans l'index soient voisines sur le disque. C'est une action ponctuelle : les insertions suivantes ne respectent pas cet ordre.

## Analogie

Ranger une bibliothèque par auteur une seule fois : retrouver un auteur va vite, mais les nouveaux livres arrivent en vrac jusqu'au prochain rangement.

## En pratique

```text
-- PostgreSQL : ranger la table commande selon l'index sur la date
CREATE INDEX idx_commande_date ON commande (date_commande);
CLUSTER commande USING idx_commande_date;
```

## Pièges courants

- `CLUSTER` pose un verrou exclusif sur la table pendant toute la réécriture : les lectures et écritures attendent.
- Ce n'est pas un index : il faut un index existant, et l'ordre se dégrade au fil des nouvelles lignes.

## À retenir

- `CLUSTER table USING index` : réorganisation ponctuelle, propre à PostgreSQL.
- Le gain se voit surtout sur les lectures par plage sur la colonne de l'index.
- À lancer hors pointe, car la table est bloquée pendant l'opération.
