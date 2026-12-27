---
mot: EQUIJOIN
titre: EQUIJOIN
niveau: 2
voir_aussi: [JOINTURE, CARTESIAN]
docs:
  - titre: Documentation PostgreSQL – Tables et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "Une équijointure peut avoir une condition `<`."
    reponse: faux
    explication: "Par définition, sa condition est une égalité."
    phrase: "Oublier `ON` : la jointure devient un produit cartésien, qui multiplie les lignes (erreur de syntaxe dans PostgreSQL)."
  - affirmation: "Une équijointure a une condition `=`."
    reponse: vrai
    explication: "C'est la seule forme de condition qu'elle accepte."
    phrase: "Une équijointure a une condition `=`."
---

## Définition

Une **équijointure** relie deux tables avec une condition d'égalité, comme `m.client_id = c.id`. C'est la forme la plus courante de `JOIN` ; une jointure dont la condition n'est pas une égalité porte le nom de jointure « thêta ».

## Analogie

Assortir chaque chaussette à celle qui a le même motif.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, total REAL);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1, 20), (11, 1, 5);

SELECT c.nom, m.total
FROM client c
JOIN commande m ON m.client_id = c.id;  -- égalité simple
```

## Pièges courants

- Oublier `ON` : la jointure devient un produit cartésien, qui multiplie les lignes (erreur de syntaxe dans PostgreSQL).
- Comparer des colonnes de types différents, comme texte et nombre : l'égalité peut ne rien renvoyer.

## À retenir

- Une équijointure a une condition `=`.
- Vérifier que la condition `ON` relie bien les bonnes colonnes.
