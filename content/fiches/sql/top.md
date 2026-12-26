---
mot: TOP
titre: TOP
niveau: 1
voir_aussi: [LIMIT, TRI, OFFSET]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "TOP 3 fonctionne dans SQLite."
    reponse: faux
    explication: "SQLite ne connaît pas TOP ; il utilise LIMIT."
    phrase: "TOP n'existe pas dans SQLite."
  - affirmation: "LIMIT remplace TOP dans PostgreSQL, MySQL et SQLite."
    reponse: vrai
    explication: "Ces bases limitent le nombre de lignes avec LIMIT."
    phrase: "LIMIT remplace TOP dans PostgreSQL, MySQL et SQLite."
---

## Définition

**`TOP`** est le mot-clé de SQL Server qui ne garde que les premières lignes d'un résultat, par exemple `SELECT TOP 3 …`. Les autres bases ont un équivalent avec `LIMIT`.

## Analogie

Un classement des trois premiers d'une course : on ne garde que le podium, pas toute la liste.

## En pratique

```text
SELECT TOP 3 nom FROM client ORDER BY nom;               -- SQL Server
SELECT nom FROM client ORDER BY nom LIMIT 3;             -- PostgreSQL, MySQL, SQLite
```

## Pièges courants

- Écrire `TOP` dans PostgreSQL, MySQL ou SQLite : la requête est refusée.
- Oublier `ORDER BY` : sans tri, les lignes gardées ne sont pas déterminées.

## À retenir

- TOP n'existe pas dans SQLite.
- LIMIT remplace TOP dans PostgreSQL, MySQL et SQLite.
- Sans ORDER BY, les lignes gardées ne sont pas déterminées.
