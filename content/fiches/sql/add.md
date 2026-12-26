---
mot: ADD
titre: ADD
niveau: 1
voir_aussi: [ALTER, CONTRAINTE, CHECK]
docs:
  - titre: Documentation SQLite – ALTER TABLE
    url: https://www.sqlite.org/lang_altertable.html
defis:
  - affirmation: "Avec SQLite, `ALTER TABLE … ADD COLUMN` peut ajouter une colonne `PRIMARY KEY`."
    reponse: faux
    explication: "SQLite refuse une colonne PRIMARY KEY ou UNIQUE dans un ADD COLUMN."
    phrase: "Croire qu'`ADD CONSTRAINT` existe partout : SQLite ne sait pas ajouter une contrainte à une table existante, PostgreSQL et MySQL le savent."
  - affirmation: "Ajouter une colonne `NOT NULL` sans valeur par défaut échoue dans SQLite."
    reponse: vrai
    explication: "Les lignes existantes auraient une valeur absente : il faut un DEFAULT."
    phrase: "Ajouter une colonne `NOT NULL` sans `DEFAULT` : la commande échoue."
---

## Définition

**`ADD`** s'utilise avec `ALTER TABLE` pour ajouter une **colonne** ou une **contrainte** à une table existante. La table garde ses données : seule sa structure change.

## Analogie

Ajouter une case « ville » sur une fiche client déjà remplie : les anciennes fiches gardent leur nom, la nouvelle case reste vide, sauf si on lui donne une valeur par défaut.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
INSERT INTO client (nom) VALUES ('Ada');

ALTER TABLE client ADD COLUMN ville TEXT DEFAULT 'Inconnue';
INSERT INTO client (nom, ville) VALUES ('Alan', 'Paris');

SELECT nom, ville FROM client;
```

## Pièges courants

- Croire qu'`ADD CONSTRAINT` existe partout : SQLite ne sait pas ajouter une contrainte à une table existante, PostgreSQL et MySQL le savent.
- Ajouter une colonne `NOT NULL` sans `DEFAULT` : la commande échoue.

## À retenir

- `ALTER TABLE … ADD` modifie la structure, pas les données existantes.
- Donner un `DEFAULT` aux colonnes ajoutées obligatoires.
- Vérifier les limites du SGBD utilisé.
