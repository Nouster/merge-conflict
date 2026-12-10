---
mot: RIGHT
titre: RIGHT JOIN
niveau: 2
voir_aussi: [LEFT, FULL, JOINTURE]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html#strange_join_names
defis:
  - affirmation: "`A RIGHT JOIN B` garde toutes les lignes de A."
    reponse: faux
    explication: "Il garde toutes celles de B, la table de droite."
    phrase: "`RIGHT JOIN` garde toute la table de droite."
  - affirmation: "`A RIGHT JOIN B` donne le même résultat que `B LEFT JOIN A`."
    reponse: vrai
    explication: "Seul l'ordre des colonnes change."
    phrase: "`A RIGHT JOIN B` équivaut à `B LEFT JOIN A`."
---

## Définition

**`RIGHT JOIN`** garde **toutes les lignes de la table de droite**, et met `NULL` dans les colonnes de gauche quand aucune ligne ne correspond. SQLite le connaît depuis la version 3.39.

## Analogie

La liste des places d'un théâtre avec le nom des spectateurs : les places vides restent sur la liste.

## En pratique

```sql
CREATE TABLE client (id INTEGER, nom TEXT);
CREATE TABLE commande (id INTEGER, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1), (11, 99);
SELECT commande.id, client.nom
FROM client RIGHT JOIN commande ON commande.client_id = client.id;   -- 10 Ada / 11 NULL
```

## Pièges courants

- Mélanger `LEFT` et `RIGHT` dans une même requête : elle devient illisible.
- L'utiliser sur une vieille version de SQLite : il n'existe que depuis la 3.39.

## À retenir

- `RIGHT JOIN` garde toute la table de droite.
- `A RIGHT JOIN B` équivaut à `B LEFT JOIN A`.
