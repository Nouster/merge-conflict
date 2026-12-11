---
mot: LEFT
titre: LEFT JOIN
niveau: 2
voir_aussi: [JOINTURE, INNER, "NULL"]
docs:
  - titre: Documentation PostgreSQL – Joined Tables
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN
defis:
  - affirmation: "Ajouter `WHERE m.montant > 10` après un `LEFT JOIN` garde les lignes sans correspondance."
    reponse: faux
    explication: "Les NULL sont éliminés : on retombe sur un INNER JOIN."
    phrase: "Ajouter `WHERE m.montant > 10` : les lignes à NULL sont éliminées, on retombe sur un INNER JOIN. Mettre la condition dans le `ON`."
  - affirmation: "`LEFT JOIN … WHERE m.id IS NULL` trouve les lignes « sans »."
    reponse: vrai
    explication: "Par exemple les clients sans commande."
    phrase: "Pour trouver les « sans » : `WHERE m.id IS NULL`."
---

## Définition

**`LEFT JOIN`** garde **toutes les lignes de la table de gauche**, même sans correspondance à droite. Les colonnes de droite valent alors `NULL`. C'est la jointure pour « tous les clients, avec leurs commandes s'ils en ont ».

## Analogie

La liste des élèves avec leur note : un élève absent au contrôle reste sur la liste, avec une case vide.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL);
INSERT INTO commande (id, client_id, montant) VALUES (10, 1, 42.0), (11, 1, 15.5), (12, 2, 99.9);

SELECT c.nom, m.montant
FROM client AS c
LEFT JOIN commande AS m ON m.client_id = c.id;   -- Grace, NULL
```

## Pièges courants

- Ajouter `WHERE m.montant > 10` : les lignes à NULL sont éliminées, on retombe sur un INNER JOIN. Mettre la condition dans le `ON`.
- Mettre la table importante à droite : c'est celle de gauche qui est gardée en entier.

## À retenir

- Toutes les lignes de gauche, NULL à droite si rien ne correspond.
- Pour trouver les « sans » : `WHERE m.id IS NULL`.
