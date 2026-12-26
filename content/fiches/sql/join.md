---
mot: JOIN
titre: JOIN
niveau: 1
voir_aussi: [INNER, LEFT, JOINTURE]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`JOIN` seul garde aussi les lignes sans correspondance."
    reponse: faux
    explication: "`JOIN` (INNER JOIN) ne garde que les correspondances ; LEFT JOIN garde les autres."
    phrase: "`INNER JOIN` ne garde que les correspondances."
  - affirmation: "Une jointure qui oublie sa condition donne toutes les combinaisons de lignes."
    reponse: vrai
    explication: "Sans condition, chaque ligne de la première table rencontre toutes celles de la seconde."
    phrase: "`JOIN` relie deux tables par une condition `ON`."
---

## Définition

**`JOIN`** réunit les lignes de deux tables qui partagent une valeur, en général une clé étrangère égale à une clé primaire. `INNER JOIN` ne garde que les lignes qui correspondent des deux côtés.

## Analogie

C'est assortir les chaussettes : on ne garde que les paires qui ont un partenaire dans l'autre panier.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, total REAL);
INSERT INTO client (id, nom) VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande (id, client_id, total) VALUES (10, 1, 25.0), (11, 1, 40.0);

SELECT c.nom, co.total
FROM client AS c
JOIN commande AS co ON co.client_id = c.id;
```

## Pièges courants

- Oublier la condition `ON` : on obtient toutes les combinaisons de lignes.
- Croire que `JOIN` garde les clients sans commande : c'est le rôle de `LEFT JOIN`.

## À retenir

- `JOIN` relie deux tables par une condition `ON`.
- `INNER JOIN` ne garde que les correspondances.
- `LEFT JOIN` garde aussi les lignes sans correspondance.
