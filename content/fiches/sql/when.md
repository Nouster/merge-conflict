---
mot: WHEN
titre: WHEN (condition)
niveau: 3
voir_aussi: [MERGE, CASE, UPSERT]
docs:
  - titre: SQLite – Expressions (CASE)
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Dans un CASE, c'est la dernière condition vraie qui gagne."
    reponse: faux
    explication: "C'est la première condition vraie qui donne le résultat."
    phrase: "Dans un `CASE`, la première condition vraie gagne : l'ordre des `WHEN` compte."
  - affirmation: "Un CASE sans ELSE renvoie NULL pour les autres cas."
    reponse: vrai
    explication: "Sans branche ELSE, aucune valeur par défaut n'est donnée."
    phrase: "Un `CASE` sans `ELSE` renvoie `NULL` pour les autres cas."
---

## Définition

**`WHEN`** introduit une condition dans `CASE` : la première condition vraie donne le résultat. Dans `MERGE`, il choisit l'action selon que la ligne cible correspond ou non à la source.

## Analogie

Un tri de courrier : « si c'est pour Lyon, à gauche ; si c'est pour Paris, à droite ; sinon, à la poubelle ».

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client (nom, ville) VALUES ('Ada', 'Lyon'), ('Alan', 'Paris'), ('Grace', 'Nice');

SELECT nom,
  CASE WHEN ville = 'Lyon' THEN 'Sud-Est'
       WHEN ville = 'Paris' THEN 'Nord'
       ELSE 'Autre'
  END AS zone
FROM client;
```

## Pièges courants

- Dans un `CASE`, la première condition vraie gagne : l'ordre des `WHEN` compte.
- Un `CASE` sans `ELSE` renvoie `NULL` pour les autres cas.

## À retenir

- `WHEN … THEN …` : une branche par condition.
- `MERGE` : `WHEN MATCHED` pour les lignes trouvées, `WHEN NOT MATCHED` pour les autres.
- Prévoir un `ELSE` dans un `CASE` qui doit toujours renvoyer une valeur.
