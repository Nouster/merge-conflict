---
mot: PREDICATE
titre: PREDICATE
niveau: 1
voir_aussi: [CONDITION, WHERE, "NULL"]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "Une ligne où le prédicat vaut inconnu (NULL) est gardée par `WHERE`."
    reponse: faux
    explication: "Seul le résultat vrai passe ; inconnu est écarté comme faux."
    phrase: "Croire que `NOT (ville = 'Lyon')` inclut les lignes sans ville : le résultat est inconnu, donc elles sont écartées."
  - affirmation: "`ville IS NULL` est un prédicat qui répond toujours vrai ou faux."
    reponse: vrai
    explication: "IS NULL ne renvoie jamais inconnu : il teste explicitement l'absence de valeur."
    phrase: "Utiliser `IS NULL` pour l'absence de valeur."
---

## Définition

Un **prédicat** est une expression qui répond **vrai**, **faux** ou **inconnu** (si un `NULL` intervient). Il suit `WHERE`, `HAVING` ou `ON`.

## Analogie

Une question fermée : « est-ce que la ville est Lyon ? ». La réponse est oui, non, ou « je ne sais pas » si l'information manque.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ada', 'Lyon'), ('Alan', NULL), ('Grace', 'Paris');

-- prédicat composé : ville absente OU ville = Lyon
SELECT nom FROM client WHERE ville IS NULL OR ville = 'Lyon';
```

## Pièges courants

- Croire que `NOT (ville = 'Lyon')` inclut les lignes sans ville : le résultat est inconnu, donc elles sont écartées.
- Confondre `= NULL` et `IS NULL` : le premier ne répond jamais vrai.

## À retenir

- Un prédicat répond vrai, faux ou inconnu.
- Seul le vrai est gardé.
- Utiliser `IS NULL` pour l'absence de valeur.
