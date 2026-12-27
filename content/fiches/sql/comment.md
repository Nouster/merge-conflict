---
mot: COMMENT
titre: COMMENT
niveau: 1
voir_aussi: ["SYNTAX", "KEYWORD", "ECHAPPEMENT"]
docs:
  - titre: "Documentation PostgreSQL – Lexical Structure"
    url: https://www.postgresql.org/docs/current/sql-syntax-lexical.html
defis:
  - affirmation: "Un commentaire `--` peut s’étendre sur plusieurs lignes."
    reponse: faux
    explication: "`--` s’arrête en fin de ligne ; pour un bloc, on utilise `/* */`."
    phrase: "Un commentaire peut mentir : une explication qui ne suit pas le code trompe plus qu’elle n’aide."
  - affirmation: "La base ignore un commentaire à l’exécution."
    reponse: vrai
    explication: "Il sert à expliquer le code à celui qui le lit."
    phrase: "`--` pour une ligne, `/* */` pour un bloc."
---

## Définition

Un **commentaire** est introduit par `--` jusqu’à la fin de la ligne, ou encadré par `/* … */`. La base l’ignore : il sert à expliquer la requête.

## Analogie

Une note au crayon dans la marge d’une recette : elle guide le lecteur, mais ne change pas le plat.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client (nom, ville) VALUES ('Ada', 'Lyon'), ('Alan', 'Paris');

-- Clients lyonnais
SELECT nom /* colonne utile */
FROM client
WHERE ville = 'Lyon';
```

## Pièges courants

- Un commentaire peut mentir : une explication qui ne suit pas le code trompe plus qu’elle n’aide.
- Commenter un `WHERE` change le sens de la requête : une suppression sans filtre peut devenir totale.

## À retenir

- `--` pour une ligne, `/* */` pour un bloc.
- La base ignore le commentaire.
- Garder le commentaire à jour avec le code.
