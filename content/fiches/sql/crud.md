---
mot: CRUD
titre: CRUD
niveau: 1
voir_aussi: [INSERT, SELECT, UPDATE, DELETE]
docs:
  - titre: Wikipédia – CRUD
    url: https://fr.wikipedia.org/wiki/CRUD
defis:
  - affirmation: "Le « R » de CRUD correspond à `REPLACE`."
    reponse: faux
    explication: "Il veut dire *Read*, lire : c'est `SELECT`."
    phrase: "C, R, U, D : `INSERT`, `SELECT`, `UPDATE`, `DELETE`."
  - affirmation: "La plupart des écrans d'une application de gestion sont du CRUD."
    reponse: vrai
    explication: "Créer, afficher, modifier ou supprimer une fiche."
    phrase: "La plupart des écrans d'une application de gestion sont du CRUD."
---

## Définition

**CRUD** résume les quatre opérations de base sur les données : **C**reate, **R**ead, **U**pdate, **D**elete. En SQL : `INSERT`, `SELECT`, `UPDATE`, `DELETE`.

## Analogie

Un carnet d'adresses : on ajoute un contact, on le lit, on corrige son numéro, on l'efface.

## En pratique

```sql
CREATE TABLE contact (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO contact (nom) VALUES ('Ada');               -- Create
SELECT * FROM contact;                                  -- Read
UPDATE contact SET nom = 'Ada Lovelace' WHERE id = 1;   -- Update
DELETE FROM contact WHERE id = 1;                       -- Delete
```

## Pièges courants

- Oublier le `WHERE` du « U » ou du « D » : toute la table est touchée.
- Croire que CRUD est une commande SQL : c'est un sigle.

## À retenir

- C, R, U, D : `INSERT`, `SELECT`, `UPDATE`, `DELETE`.
- La plupart des écrans d'une application de gestion sont du CRUD.
