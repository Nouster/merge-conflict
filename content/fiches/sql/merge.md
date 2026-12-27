---
mot: MERGE
titre: MERGE (fusion)
niveau: 3
voir_aussi: [UPSERT, CONFLICT, INSERT]
docs:
  - titre: Documentation PostgreSQL – MERGE
    url: https://www.postgresql.org/docs/current/sql-merge.html
defis:
  - affirmation: "MySQL et SQLite disposent de l'instruction MERGE."
    reponse: faux
    explication: "Ces deux moteurs n'ont pas MERGE : ils utilisent leurs propres syntaxes d'upsert."
    phrase: "Disponible dans PostgreSQL 15 et plus, Oracle, SQL Server ; MySQL et SQLite n'ont pas `MERGE`."
  - affirmation: "Plusieurs lignes source qui correspondent à une même cible font échouer MERGE."
    reponse: vrai
    explication: "Le SGBD ne sait pas laquelle appliquer."
    phrase: "Si plusieurs lignes source correspondent à une même ligne cible, la requête échoue."
---

## Définition

**`MERGE`** applique en une seule instruction une mise à jour si une ligne existe déjà dans la cible, et une insertion sinon (parfois une suppression). La source est une table ou une requête, et la correspondance se fait avec `ON`.

## Analogie

Mettre à jour un carnet d'adresses avec une liste de contacts : si la personne est déjà là, on corrige la fiche, sinon on en crée une nouvelle.

## En pratique

```text
MERGE INTO stock s
USING livraison l ON s.ref = l.ref
WHEN MATCHED THEN UPDATE SET qte = s.qte + l.qte
WHEN NOT MATCHED THEN INSERT (ref, qte) VALUES (l.ref, l.qte);
```

## Pièges courants

- Disponible dans PostgreSQL 15 et plus, Oracle, SQL Server ; MySQL et SQLite n'ont pas `MERGE`.
- Si plusieurs lignes source correspondent à une même ligne cible, la requête échoue.

## À retenir

- `MERGE` regroupe UPDATE, INSERT et parfois DELETE en une instruction.
- Sur MySQL : `INSERT … ON DUPLICATE KEY UPDATE` ; sur SQLite : `INSERT … ON CONFLICT`.
- Dédoublonner la source avant le `MERGE`.
