---
mot: SYNTAX
titre: SYNTAX
niveau: 1
voir_aussi: [SQL, KEYWORD, LIMIT]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "La syntaxe SQL est identique dans toutes les bases."
    reponse: faux
    explication: "Les bases gardent un noyau commun mais diffèrent sur des points précis."
    phrase: "La syntaxe SQL varie selon la base."
  - affirmation: "Une même requête peut être refusée par une autre base pour une question de syntaxe."
    reponse: vrai
    explication: "Par exemple, TOP n'existe pas partout, alors que LIMIT est plus répandu."
    phrase: "Une requête peut être refusée par une autre base."
---

## Définition

La **syntaxe** désigne les règles d'écriture d'un langage : l'ordre des mots-clés, la ponctuation, les parenthèses. Une requête mal écrite est refusée avant même d'être exécutée.

## Analogie

La grammaire d'une langue : une phrase peut être compréhensible mais fausse en grammaire, et le correcteur la refuse.

## En pratique

```sql
CREATE TABLE tache (id INTEGER PRIMARY KEY, titre TEXT NOT NULL);
INSERT INTO tache (titre) VALUES ('Lire');
SELECT titre FROM tache ORDER BY titre;
```

## Pièges courants

- Oublier une virgule ou une parenthèse : la base renvoie une erreur de syntaxe.
- Mélanger les dialectes, par exemple `TOP` (SQL Server) et `LIMIT` (PostgreSQL, MySQL, SQLite).

## À retenir

- La syntaxe SQL varie selon la base.
- Une requête peut être refusée par une autre base.
- Oublier une virgule provoque une erreur de syntaxe.
