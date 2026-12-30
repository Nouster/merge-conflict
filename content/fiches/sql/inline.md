---
mot: INLINE
titre: INLINE
niveau: 3
voir_aussi: ["CTE", "WITH", "DERIVE"]
docs:
  - titre: "Documentation PostgreSQL – WITH (CTE)"
    url: https://www.postgresql.org/docs/current/queries-with.html
defis:
  - affirmation: "`NOT MATERIALIZED` force la base à stocker le résultat de la CTE."
    reponse: faux
    explication: "C'est le contraire : la CTE est intégrée à la requête."
    phrase: "`NOT MATERIALIZED` demande à la base d'intégrer la CTE à la requête."
  - affirmation: "Depuis PostgreSQL 12, une CTE référencée une fois est souvent intégrée à la requête."
    reponse: vrai
    explication: "La base peut alors optimiser la requête comme si la CTE était une sous-requête."
    phrase: "Une CTE référencée une fois est souvent intégrée à la requête."
---

## Définition

Une CTE (`WITH`) est **intégrée** (inline) quand la base la **réécrit dans la requête** au lieu de calculer un résultat intermédiaire. `NOT MATERIALIZED` le demande explicitement.

## Analogie

Une recette dont on fond les étapes au fil du travail, plutôt que de préparer une sauce à part.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris');

WITH clients_lyon AS NOT MATERIALIZED (
  SELECT id, nom FROM client WHERE ville = 'Lyon'
)
SELECT nom FROM clients_lyon;   -- la CTE est intégrée à la requête
```

## Pièges courants

- Croire que `WITH` force toujours un calcul intermédiaire : depuis PostgreSQL 12, la CTE est souvent intégrée.
- Ajouter `MATERIALIZED` sans raison : on fige un résultat intermédiaire qui peut être plus lourd.

## À retenir

- `NOT MATERIALIZED` demande à la base d'intégrer la CTE à la requête.
- Une CTE référencée une fois est souvent intégrée à la requête.
- `WITH` nomme une sous-requête en tête de requête.
- `NOT MATERIALIZED` = intégrée.
