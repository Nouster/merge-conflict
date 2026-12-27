---
mot: MATCHED
titre: MATCHED
niveau: 2
voir_aussi: [UPSERT, JOIN, UPDATE]
docs:
  - titre: Documentation PostgreSQL – MERGE
    url: https://www.postgresql.org/docs/current/sql-merge.html
defis:
  - affirmation: "« `WHEN MATCHED` traite les lignes source sans correspondance. »"
    reponse: faux
    explication: "Les lignes sans correspondance relèvent de WHEN NOT MATCHED."
    phrase: "`WHEN MATCHED` ne traite que les lignes qui ont trouvé leur cible."
  - affirmation: "« `MERGE` peut faire un `UPDATE` et un `INSERT` dans la même instruction. »"
    reponse: vrai
    explication: "C'est l'intérêt de MERGE."
    phrase: "`MERGE` peut faire un `UPDATE` et un `INSERT` dans la même instruction."
---

## Définition

Dans **`MERGE`**, la clause **`WHEN MATCHED`** s'applique aux lignes de la source qui ont **trouvé leur correspondance** dans la cible, par exemple pour les mettre à jour. La clause `WHEN NOT MATCHED` traite les autres.

## Analogie

Un tri de courrier : ce qui correspond à une adresse connue va dans la boîte existante, le reste reçoit une nouvelle boîte.

## En pratique

```text
-- PostgreSQL 15+ ou SQL Server
MERGE INTO stock AS cible
USING ventes AS source ON cible.produit = source.produit
WHEN MATCHED THEN UPDATE SET qte = cible.qte - source.qte
WHEN NOT MATCHED THEN INSERT (produit, qte) VALUES (source.produit, 0);
```

## Pièges courants

- `WHEN MATCHED` ne traite que les lignes qui ont trouvé leur cible. Les autres relèvent de `WHEN NOT MATCHED`.
- SQLite n'a pas `MERGE` : il faut `INSERT ... ON CONFLICT` (voir UPSERT).

## À retenir

- `MERGE` peut faire un `UPDATE` et un `INSERT` dans la même instruction.
- Chaque `WHEN` compte : `MATCHED` pour trouvé, `NOT MATCHED` pour absent.
- `MERGE` existe en PostgreSQL 15+ et SQL Server ; MySQL et SQLite ne l'ont pas.
