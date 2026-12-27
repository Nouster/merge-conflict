---
mot: VIEW
titre: VIEW
niveau: 3
voir_aussi: [MATVIEW, TABLE, SELECT]
docs:
  - titre: SQLite – CREATE VIEW
    url: https://www.sqlite.org/lang_createview.html
defis:
  - affirmation: "Une vue ne stocke pas de données, elle relance sa requête à chaque lecture."
    reponse: vrai
    explication: "Une vue est une requête nommée : rien n'est copié au moment de sa création."
    phrase: "Une vue ne stocke pas de données : elle relance sa requête."
  - affirmation: "Une vue stocke une copie des données au moment de sa création."
    reponse: faux
    explication: "C'est une vue matérialisée qui stocke ; une vue simple relance sa requête."
    phrase: "Une vue ne stocke pas de données : elle relance sa requête."
---

## Définition

Une **vue** est une requête nommée qui se lit comme une table. Elle ne stocke rien : chaque lecture relance le `SELECT` qui la définit.

## Analogie

Un raccourci vers un dossier : on l'ouvre comme le dossier lui-même, mais le contenu est toujours celui du dossier d'origine.

## En pratique

```sql
CREATE TABLE u (id INTEGER PRIMARY KEY, nom TEXT, actif BOOLEAN);
INSERT INTO u VALUES (1, 'Ada', 1), (2, 'Alan', 0);
CREATE VIEW utilisateurs_actifs AS
  SELECT * FROM u WHERE actif;
SELECT nom FROM utilisateurs_actifs;
```

## Pièges courants

- Une vue ne stocke pas de données : elle relance sa requête, donc reste à jour mais peut être lente.
- `SELECT *` dans une vue fige les colonnes au moment de sa création (PostgreSQL) : une colonne ajoutée ensuite n'y apparaît pas.

## À retenir

- Une vue est une requête nommée, lue comme une table.
- Une vue ne stocke pas de données : elle relance sa requête.
- Contrairement à `MATVIEW`, elle ne garde aucun résultat.
- Elle sert à réutiliser et à masquer une requête complexe.
