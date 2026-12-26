---
mot: ANTI
titre: ANTI
niveau: 2
voir_aussi: [JOINTURE, EXISTS, "NULL"]
docs:
  - titre: Documentation PostgreSQL – Tables et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "`NOT IN` et `NOT EXISTS` donnent toujours le même résultat, même avec des `NULL`."
    reponse: faux
    explication: "Avec un `NULL` dans la sous-requête, `NOT IN` ne renvoie plus rien."
    phrase: "`NOT IN` avec une sous-requête qui renvoie un `NULL` : aucune ligne n'est renvoyée."
  - affirmation: "Une anti-jointure garde les lignes sans correspondance."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Une anti-jointure garde les lignes sans correspondance."
---

## Définition

Une **anti-jointure** garde les lignes d'une table qui n'ont **aucune** correspondance dans l'autre. SQLite et PostgreSQL n'ont pas de mot-clé `ANTI JOIN` : on l'écrit avec `LEFT JOIN` suivi de `IS NULL`, ou avec `NOT EXISTS`.

## Analogie

Une liste d'invités : on cherche ceux qui n'ont jamais reçu de ticket pour la soirée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1);

-- Clients sans aucune commande : Alan
SELECT c.nom
FROM client c
LEFT JOIN commande m ON m.client_id = c.id
WHERE m.id IS NULL;
```

## Pièges courants

- `NOT IN` avec une sous-requête qui renvoie un `NULL` : aucune ligne n'est renvoyée.
- Écrire `= NULL` au lieu de `IS NULL` : la condition n'est jamais vraie.

## À retenir

- Une anti-jointure garde les lignes sans correspondance.
- `LEFT JOIN … WHERE colonne IS NULL` ou `NOT EXISTS`.
