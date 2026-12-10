---
mot: VALUES
titre: VALUES
niveau: 1
voir_aussi: [INSERT, DEFAULT, COLONNE]
docs:
  - titre: Documentation SQLite – INSERT
    url: https://www.sqlite.org/lang_insert.html
defis:
  - affirmation: "Un `INSERT` n'ajoute qu'une ligne à la fois."
    reponse: faux
    explication: "`VALUES (...), (...)` en ajoute plusieurs en une instruction."
    phrase: "Plusieurs parenthèses ajoutent plusieurs lignes."
  - affirmation: "L'ordre des valeurs suit l'ordre des colonnes listées."
    reponse: vrai
    explication: "`(nom, ville) VALUES ('Ada', 'Lyon')`."
    phrase: "L'ordre des valeurs suit l'ordre des colonnes listées."
---

## Définition

**`VALUES`** donne les valeurs d'un `INSERT`, une paire de parenthèses par ligne, dans l'**ordre des colonnes** listées juste avant.

## Analogie

Remplir un formulaire : chaque case reçoit sa valeur dans l'ordre des intitulés.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client (nom, ville) VALUES ('Ada', 'Lyon'), ('Alan', 'Paris');
SELECT count(*) FROM client;   -- 2
```

## Pièges courants

- Omettre la liste des colonnes : la moindre colonne ajoutée à la table casse l'`INSERT`.
- Inverser deux valeurs : la base ne voit rien si les types sont compatibles.

## À retenir

- L'ordre des valeurs suit l'ordre des colonnes listées.
- Plusieurs parenthèses ajoutent plusieurs lignes.
