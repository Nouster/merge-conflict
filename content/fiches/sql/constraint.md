---
mot: CONSTRAINT
titre: CONSTRAINT
niveau: 2
voir_aussi: [CHECK, FOREIGN]
docs:
  - titre: Documentation PostgreSQL – contraintes
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Une contrainte n'est contrôlée qu'à la lecture des données."
    reponse: faux
    explication: "La base la vérifie à l'écriture, pas au moment où l'on lit."
    phrase: "Croire qu'une contrainte se vérifie plus tard : elle est contrôlée à chaque INSERT et UPDATE."
  - affirmation: "`CHECK` refuse toute écriture qui ne respecte pas la condition."
    reponse: vrai
    explication: "Une valeur hors règle ne peut pas entrer dans la table."
    phrase: "`CHECK` refuse toute écriture qui ne respecte pas la condition."
---

## Définition

**Une `CONSTRAINT`** est une règle que la base fait respecter à chaque écriture : valeur unique, obligatoire, dans une plage, ou liée à une autre table. Une écriture qui viole la règle est refusée, même si la requête est bien écrite.

## Analogie

Le contrôleur à l'entrée d'un stade : sans billet valide, pas d'accès, quel que soit le spectateur. L'analogie s'arrête là : la contrainte ne juge pas la personne, elle applique la règle à chaque entrée.

## En pratique

```sql
CREATE TABLE produit (
  id INTEGER PRIMARY KEY,
  reference TEXT NOT NULL UNIQUE,
  prix REAL CONSTRAINT prix_positif CHECK (prix >= 0)
);
INSERT INTO produit (id, reference, prix) VALUES (1, 'A-01', 9.5);

SELECT reference, prix
FROM produit;
```

## Pièges courants

- Croire qu'une contrainte se vérifie plus tard : elle est contrôlée à chaque INSERT et UPDATE.
- Mettre la règle seulement dans l'application : un autre programme peut alors écrire n'importe quoi.

## À retenir

- `CHECK` refuse toute écriture qui ne respecte pas la condition.
- `NOT NULL`, `UNIQUE` et `CHECK` sont des contraintes de colonne.
- La règle en base protège contre tous les programmes, pas seulement le sien.
