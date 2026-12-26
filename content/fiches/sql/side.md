---
mot: SIDE
titre: SIDE
niveau: 2
voir_aussi: [JOINTURE, OUTER, "NULL"]
docs:
  - titre: Documentation PostgreSQL – Clauses FROM et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-FROM
defis:
  - affirmation: "Dans un `LEFT JOIN`, les lignes sans correspondance à droite disparaissent."
    reponse: faux
    explication: "Elles restent, avec des valeurs `NULL` à droite."
    phrase: "Elles restent, avec `NULL` à droite."
  - affirmation: "Un `LEFT JOIN` garde toutes les lignes de la table de gauche."
    reponse: vrai
    explication: "C'est le côté conservé de la jointure."
    phrase: "C'est le côté conservé."
---

## Définition

Dans une jointure externe, chaque **côté** a un rôle : le côté conservé garde toutes ses lignes, l'autre peut ne rien trouver. Dans un `LEFT JOIN`, la table de gauche est le côté conservé, et la droite peut valoir `NULL`.

## Analogie

C'est une liste d'invités à un mariage : on garde tous les invités (côté gauche), même ceux sans cadeau (côté droit vide). L'analogie tient, car le côté vide n'efface pas l'invité.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, total REAL);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (1, 1, 30.0);

-- Alan apparaît, avec total NULL
SELECT c.nom, o.total
FROM client c
LEFT JOIN commande o ON o.client_id = c.id;
```

## Pièges courants

- Croire qu'une ligne sans correspondance disparaît : avec `LEFT JOIN`, elle reste.
- Filtrer le côté droit dans `WHERE` : cela retire les `NULL` et annule la jointure externe.

## À retenir

- Le côté conservé garde toutes ses lignes.
- Le côté vide donne `NULL`.
- Filtrer le côté vide dans `ON`, pas dans `WHERE`.
- Elles restent, avec `NULL` à droite.
- C'est le côté conservé.
