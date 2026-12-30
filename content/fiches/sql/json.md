---
mot: JSON
titre: JSON
niveau: 3
voir_aussi: [JSONB, BSON]
docs:
  - titre: PostgreSQL – Types JSON
    url: https://www.postgresql.org/docs/current/datatype-json.html
defis:
  - affirmation: "`->>` renvoie la valeur sous forme de texte en PostgreSQL."
    reponse: vrai
    explication: "`->>` donne du texte, `->` donne du JSON."
    phrase: "`->` renvoie du JSON, `->>` du texte."
  - affirmation: "`->` renvoie du texte brut, comme `->>`."
    reponse: faux
    explication: "`->` renvoie un élément JSON ; c'est `->>` qui renvoie du texte."
    phrase: "`->` renvoie du JSON, `->>` du texte."
---

## Définition

**JSON** est un format de données textuel, à clés et valeurs imbriquées. PostgreSQL le stocke dans les types `json` (texte conservé tel quel) ou `jsonb` (binaire, interrogeable et indexable).

## Analogie

Une fiche d'inscription remplie à la main : on peut lire un champ précis, mais la fiche n'est pas une colonne du tableau officiel.

## En pratique

```text
-- PostgreSQL
SELECT '{"a": 1}'::jsonb ->> 'a';   -- '1' (texte)
SELECT '{"a": 1}'::jsonb -> 'a';    -- 1 (JSON)
```

## Pièges courants

- `->` renvoie du JSON, `->>` du texte : comparer un JSON à une chaîne donne un résultat faux.
- `json` garde le texte tel quel ; `jsonb` est stocké en binaire et s'indexe. Choisir `jsonb` pour les recherches.

## À retenir

- `->` renvoie du JSON, `->>` du texte.
- `jsonb` est le type à privilégier pour interroger.
- JSON n'est pas une table : une clé absente donne `NULL`.
