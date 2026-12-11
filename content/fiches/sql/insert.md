---
mot: INSERT
titre: INSERT
niveau: 1
voir_aussi: [TABLE, UPDATE, CLE]
docs:
  - titre: Documentation PostgreSQL – INSERT
    url: https://www.postgresql.org/docs/current/sql-insert.html
defis:
  - affirmation: "Omettre la liste des colonnes dans un `INSERT` ne pose jamais problème."
    reponse: faux
    explication: "L'insertion casse quand on ajoute une colonne."
    phrase: "Omettre la liste des colonnes : l'insertion casse quand on ajoute une colonne."
  - affirmation: "Insérer des milliers de lignes hors transaction est très lent."
    reponse: vrai
    explication: "Une transaction les regroupe."
    phrase: "Insérer ligne par ligne des milliers de données sans transaction : très lent."
---

## Définition

**`INSERT INTO`** ajoute une ou plusieurs lignes. On liste les **colonnes**, puis les **valeurs** dans le même ordre. Les colonnes non citées prennent leur valeur par défaut (ou `NULL`). La base vérifie toutes les contraintes : une valeur interdite fait échouer l'insertion.

## Analogie

Remplir une nouvelle fiche dans un classeur : on écrit chaque information dans la bonne case, et la secrétaire refuse une fiche sans nom.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, prix REAL DEFAULT 0);
INSERT INTO produit (id, nom, prix) VALUES (1, 'Clavier', 49.90);
INSERT INTO produit (id, nom) VALUES (2, 'Souris');          -- prix = 0 par défaut
INSERT INTO produit (id, nom, prix) VALUES (3, 'Écran', 199), (4, 'Câble', 9.5);
SELECT * FROM produit;
```

## Pièges courants

- Omettre la liste des colonnes : l'insertion casse quand on ajoute une colonne.
- Construire l'`INSERT` en concaténant des saisies utilisateur : injection SQL.
- Insérer ligne par ligne des milliers de données sans transaction : très lent.

## À retenir

- `INSERT INTO table (colonnes) VALUES (…)`.
- Toujours lister les colonnes.
- Plusieurs lignes d'un coup, dans une transaction.
