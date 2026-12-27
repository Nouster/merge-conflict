---
mot: CONFLICT
titre: CONFLICT
niveau: 2
voir_aussi: [UPSERT, UNIQUE, INSERT]
docs:
  - titre: Documentation PostgreSQL – INSERT
    url: https://www.postgresql.org/docs/current/sql-insert.html
defis:
  - affirmation: "« `ON CONFLICT` ne fonctionne qu'avec une clé primaire, jamais avec une contrainte `UNIQUE`. »"
    reponse: faux
    explication: "Une contrainte UNIQUE convient aussi comme cible."
    phrase: "`ON CONFLICT` fonctionne avec une contrainte `UNIQUE` aussi, pas seulement avec la clé primaire."
  - affirmation: "« `DO NOTHING` laisse la ligne existante intacte en cas de conflit. »"
    reponse: vrai
    explication: "L'insertion en conflit est simplement ignorée."
    phrase: "`DO NOTHING` laisse la ligne existante intacte en cas de conflit."
---

## Définition

**`ON CONFLICT`** indique quoi faire quand un `INSERT` heurte une contrainte d'unicité : ignorer la ligne avec `DO NOTHING`, ou la mettre à jour avec `DO UPDATE`. Le mot **`CONFLICT`** suit `ON` dans PostgreSQL et SQLite.

## Analogie

Un guichet qui refuse un doublon : on décide de passer son chemin, ou de corriger la fiche existante.

## En pratique

```sql
CREATE TABLE stock (produit TEXT PRIMARY KEY, qte INTEGER);
INSERT INTO stock VALUES ('stylo', 5);
INSERT INTO stock VALUES ('stylo', 3)
  ON CONFLICT (produit) DO NOTHING;
SELECT qte FROM stock;  -- 5
```

## Pièges courants

- Une cible sans contrainte correspondante provoque une erreur : `ON CONFLICT (colonne)` exige une contrainte sur cette colonne.
- MySQL n'a pas `ON CONFLICT` : il utilise `ON DUPLICATE KEY UPDATE`.

## À retenir

- `ON CONFLICT` fonctionne avec une contrainte `UNIQUE` aussi, pas seulement avec la clé primaire.
- `DO NOTHING` laisse la ligne existante intacte en cas de conflit.
- Dans `DO UPDATE`, `excluded` désigne la ligne qu'on voulait insérer.
