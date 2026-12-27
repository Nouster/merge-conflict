---
mot: TSVECTOR
titre: TSVECTOR
niveau: 3
voir_aussi: ["SEARCH", "TEXT", "JSONB"]
docs:
  - titre: "Documentation PostgreSQL – Types de recherche plein texte"
    url: https://www.postgresql.org/docs/current/datatype-textsearch.html
defis:
  - affirmation: "`to_tsvector` renvoie le texte tel quel, sans transformation."
    reponse: faux
    explication: "Il réduit les mots à leurs racines, selon la langue choisie."
    phrase: "Il réduit les mots à leurs racines selon la langue."
  - affirmation: "Un `tsvector` s'indexe avec un index GIN."
    reponse: vrai
    explication: "Sans index, chaque recherche recalcule le vecteur."
    phrase: "On le stocke et on l'indexe (GIN)."
---

## Définition

Un **`tsvector`** est un type PostgreSQL qui **représente un texte sous forme de racines de mots** pour la recherche plein texte. `to_tsvector('french', …)` le construit selon la langue.

## Analogie

Un index de livre qui ne retient que les racines des mots : « chats » et « chat » renvoient à la même entrée.

## En pratique

```text
SELECT to_tsvector('french', 'Les chats dorment');   -- liste de racines
SELECT * FROM article
WHERE to_tsvector('french', texte) @@ to_tsquery('french', 'chat');
```

## Pièges courants

- Oublier la langue (`'french'`) : les racines changent selon la langue.
- Recalculer le `tsvector` à chaque requête : on le stocke et on l'indexe (GIN).

## À retenir

- Il réduit les mots à leurs racines selon la langue.
- On le stocke et on l'indexe (GIN).
- `tsvector` = texte réduit aux racines.
- Toujours préciser la langue.
