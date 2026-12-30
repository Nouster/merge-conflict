---
mot: GIN
titre: Index GIN
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Index GIN
  url: https://www.postgresql.org/docs/current/gin.html
defis:
- affirmation: Un index GIN accélère la recherche d'un élément dans un tableau.
  reponse: vrai
  explication: Il sert les recherches de contenu.
  phrase: Il sert les recherches de contenu.
- affirmation: Un index GIN est le choix habituel pour trier une colonne de nombres simples.
  reponse: faux
  explication: Un B-tree est fait pour cela.
  phrase: 'L''employer pour trier une colonne simple : un B-tree est fait pour cela.'
---

## Définition

Index inversé de PostgreSQL qui **associe chaque élément aux lignes qui le contiennent**. Il convient aux valeurs composées.

## Analogie

L'index à la fin d'un livre : chaque mot renvoie à toutes ses pages.

## En pratique

```text
-- PostgreSQL
CREATE TABLE doc (id int, tags text[]);
CREATE INDEX ON doc USING gin (tags);  -- index inversé
SELECT id FROM doc WHERE tags @> ARRAY['sql'];
```

## Pièges courants

- L'employer pour trier une colonne simple : un B-tree est fait pour cela.
- Négliger son coût d'écriture : une ligne peut ajouter de nombreuses entrées.

## À retenir

- Il sert les recherches de contenu.
- Il coûte plus cher à mettre à jour qu'un B-tree.
