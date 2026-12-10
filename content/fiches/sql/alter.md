---
mot: ALTER
titre: ALTER
niveau: 1
voir_aussi: [CREATE, TABLE, COLONNE, DEFAULT]
docs:
  - titre: Documentation SQLite – ALTER TABLE
    url: https://www.sqlite.org/lang_altertable.html
defis:
  - affirmation: "Ajouter une colonne avec `ALTER TABLE` efface les lignes existantes."
    reponse: faux
    explication: "Les lignes restent ; la nouvelle colonne y vaut `NULL` ou sa valeur par défaut."
    phrase: "Les lignes existantes gardent leurs valeurs."
  - affirmation: "`ALTER TABLE` peut renommer une table ou une colonne."
    reponse: vrai
    explication: "`RENAME TO` et `RENAME COLUMN`."
    phrase: "`ALTER TABLE` ajoute ou renomme sans recréer la table."
---

## Définition

**`ALTER TABLE`** modifie la **structure** d'une table existante : ajouter une colonne, en renommer une, renommer la table. Les lignes déjà présentes sont gardées.

## Analogie

Ajouter une colonne « téléphone » à un carnet d'adresses déjà rempli : les anciennes fiches restent, la case est juste vide.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada');
ALTER TABLE client ADD COLUMN email TEXT;
ALTER TABLE client RENAME COLUMN nom TO nom_complet;
SELECT * FROM client;   -- 1 | Ada | NULL
```

## Pièges courants

- Croire que SQLite sait tout faire avec `ALTER TABLE` : changer un type demande de recréer la table.
- Ajouter une colonne `NOT NULL` sans valeur par défaut à une table remplie : refusé.

## À retenir

- `ALTER TABLE` ajoute ou renomme sans recréer la table.
- Les lignes existantes gardent leurs valeurs.
