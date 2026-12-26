---
mot: MATCH
titre: MATCH
niveau: 1
voir_aussi: [LIKE, PATTERN, EQUAL]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "`MATCH` a la même syntaxe et le même sens dans tous les SGBD."
    reponse: faux
    explication: "MATCH n'est pas standard : MySQL l'utilise avec AGAINST, SQLite seulement sur les tables de recherche plein texte."
    phrase: "Chercher la syntaxe `MATCH` d'un SGBD dans un autre : elle ne se transporte pas."
  - affirmation: "`titre LIKE 'SQL%'` garde les titres qui commencent par « SQL »."
    reponse: vrai
    explication: "Le `%` remplace n'importe quelle suite de caractères, placée après SQL."
    phrase: "`LIKE` pour un motif, `=` pour une égalité."
---

## Définition

Une **correspondance** (match) relie deux valeurs : elles sont égales, ou la valeur répond à un motif. En SQL, on l'écrit avec `=`, `LIKE`, ou `MATCH` selon le SGBD.

## Analogie

Une clé qui ouvre une serrure : c'est la correspondance. Une clé à motif qui ouvre plusieurs portes se comporte comme `LIKE`.

## En pratique

```sql
CREATE TABLE livre (titre TEXT);
INSERT INTO livre VALUES ('SQL pour débutants'), ('Java avancé'), ('SQLite en pratique');

-- les deux titres qui commencent par SQL
SELECT titre FROM livre WHERE titre LIKE 'SQL%';
```

## Pièges courants

- Chercher la syntaxe `MATCH` d'un SGBD dans un autre : elle ne se transporte pas.
- Croire que `LIKE` et `=` donnent le même résultat : `LIKE` cherche un motif.

## À retenir

- Une correspondance relie deux valeurs.
- `LIKE` pour un motif, `=` pour une égalité.
- `MATCH` dépend du SGBD.
