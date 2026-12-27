---
mot: TARGET
titre: TARGET
niveau: 2
voir_aussi: [MATCHED, UPSERT, UPDATE]
docs:
  - titre: Documentation PostgreSQL – MERGE
    url: https://www.postgresql.org/docs/current/sql-merge.html
defis:
  - affirmation: "Dans un `MERGE`, la source reçoit les changements."
    reponse: faux
    explication: "C'est la cible qui les reçoit ; la source ne fournit que les données."
    phrase: "Confondre la cible et la source : les changements partent dans la mauvaise table."
  - affirmation: "La cible reçoit les changements."
    reponse: vrai
    explication: "Insertions, mises à jour et suppressions s'appliquent à la cible."
    phrase: "La cible reçoit les changements."
---

## Définition

Dans un `MERGE`, la **cible** (target) est la table qui reçoit les changements : insertions, mises à jour ou suppressions, à partir d'une source. `MERGE` existe dans PostgreSQL 15 et plus, Oracle et SQL Server ; SQLite n'a que `ON CONFLICT`.

## Analogie

Mettre à jour un carnet d'adresses à partir d'une liste reçue : la liste est la source, le carnet la cible.

## En pratique

```text
-- PostgreSQL 15 et plus
MERGE INTO stock AS cible
USING livraison AS source ON cible.produit = source.produit
WHEN MATCHED THEN UPDATE SET quantite = cible.quantite + source.quantite
WHEN NOT MATCHED THEN INSERT (produit, quantite) VALUES (source.produit, source.quantite);
```

## Pièges courants

- Confondre la cible et la source : les changements partent dans la mauvaise table.
- Une condition `ON` trop large : plusieurs lignes sources touchent la même cible, et PostgreSQL refuse le `MERGE`.

## À retenir

- La cible reçoit les changements.
- `WHEN MATCHED` met à jour, `WHEN NOT MATCHED` insère.
