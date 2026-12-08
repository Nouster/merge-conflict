---
mot: CONTRAINTE
titre: Contrainte
niveau: 2
voir_aussi: [CLE, ETRANGERE, "NULL", INTEGRITE]
docs:
  - titre: Documentation PostgreSQL – Constraints
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Une règle vérifiée seulement par l'application peut être contournée par un import."
    reponse: vrai
    explication: "La base, elle, vérifie à chaque écriture."
    phrase: "Ne valider les règles que dans l'application : un import ou un script contourne tout."
  - affirmation: "Les contraintes ne sont vérifiées qu'à la création de la table."
    reponse: faux
    explication: "Elles le sont à chaque écriture."
    phrase: "Vérifiées par la base à chaque écriture."
---

## Définition

Une **contrainte** est une règle que la base fait respecter à chaque écriture : **`NOT NULL`**, **`UNIQUE`**, **`CHECK`** (une condition), **`PRIMARY KEY`**, **`FOREIGN KEY`**. Une écriture qui la viole est refusée. C'est la dernière ligne de défense : même un script ou une application boguée ne peut pas la contourner.

## Analogie

Le détrompeur d'une prise électrique : sa forme empêche physiquement de la brancher à l'envers, même par distraction.

## En pratique

```sql
CREATE TABLE compte (
    id      INTEGER PRIMARY KEY,
    iban    TEXT NOT NULL UNIQUE,
    solde   REAL NOT NULL DEFAULT 0 CHECK (solde >= 0),
    type    TEXT NOT NULL CHECK (type IN ('courant', 'epargne'))
);
INSERT INTO compte (iban, type) VALUES ('FR76 0000 0000 0001', 'courant');
-- UPDATE compte SET solde = -10;   → refusé par le CHECK
SELECT * FROM compte;
```

## Pièges courants

- Ne valider les règles que dans l'application : un import ou un script contourne tout.
- Désactiver les contraintes « temporairement » pour un import.
- Écrire des messages d'erreur incompréhensibles faute de nommer les contraintes.

## À retenir

- `NOT NULL`, `UNIQUE`, `CHECK`, clés.
- Vérifiées par la base à chaque écriture.
- Complètent la validation applicative.
