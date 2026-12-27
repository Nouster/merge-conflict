---
mot: EXECUTE
titre: EXECUTE
niveau: 1
voir_aussi: ["PREPAREE", "PROCEDURE", "SELECT"]
docs:
  - titre: "Documentation PostgreSQL – EXECUTE"
    url: https://www.postgresql.org/docs/current/sql-execute.html
defis:
  - affirmation: "`EXECUTE` est le mot qui crée une table en SQL."
    reponse: faux
    explication: "On crée une table avec `CREATE TABLE`."
    phrase: "Croire que `EXECUTE` existe dans SQLite : il faut passer par l’API du langage."
  - affirmation: "Dans PostgreSQL, `EXECUTE` lance une requête préparée."
    reponse: vrai
    explication: "Elle a été préparée avec `PREPARE`."
    phrase: "Exécuter = faire tourner une requête."
---

## Définition

**Exécuter**, c’est faire tourner une requête ou une procédure. Dans PostgreSQL, `EXECUTE` lance une requête préparée avec `PREPARE` ; SQLite ne possède pas cette instruction.

## Analogie

Une recette : on ne la lit pas seulement, on la fait cuire pour obtenir le plat.

## En pratique

```text
PREPARE liste (text) AS
  SELECT nom FROM client WHERE ville = $1;

EXECUTE liste('Lyon');
```

## Pièges courants

- Croire que `EXECUTE` existe dans SQLite : il faut passer par l’API du langage.
- Le mot « exécuter » d’un outil graphique signifie souvent « lancer la requête sous le curseur », pas une instruction SQL.

## À retenir

- Exécuter = faire tourner une requête.
- `PREPARE` puis `EXECUTE` dans PostgreSQL.
- Les paramètres se passent avec `$1`.
