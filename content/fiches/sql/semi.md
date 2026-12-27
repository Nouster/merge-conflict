---
mot: SEMI
titre: SEMI
niveau: 2
voir_aussi: [EXISTS, ANTI]
docs:
  - titre: Documentation PostgreSQL – sous-requêtes et EXISTS
    url: https://www.postgresql.org/docs/current/functions-subquery.html
defis:
  - affirmation: "Une jointure semi duplique chaque ligne une fois par correspondance."
    reponse: faux
    explication: "Elle garde chaque ligne une seule fois, sans ramener la seconde table."
    phrase: "sans la dupliquer ni ramener les colonnes de la seconde"
  - affirmation: "Une jointure semi se traduit en SQL par EXISTS ou IN."
    reponse: vrai
    explication: "Ces deux formes disent « il existe au moins une correspondance »."
    phrase: "Une jointure semi se traduit en SQL par `EXISTS` ou `IN`."
---

## Définition

**Une jointure semi** (*semi-join*) garde une ligne de la première table s'il existe au moins une correspondance dans la seconde, sans la dupliquer ni ramener les colonnes de la seconde. Elle se traduit en SQL par `EXISTS` ou `IN`.

## Analogie

Demander à la liste des élèves : qui a rendu au moins un devoir ? Peu importe combien : chaque élève n'apparaît qu'une fois.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1), (11, 1);

SELECT c.nom
FROM client c
WHERE EXISTS (SELECT 1 FROM commande m WHERE m.client_id = c.id);
```

## Pièges courants

- Remplacer `EXISTS` par un `JOIN` sans précaution : Ada apparaît deux fois, une fois par commande.
- Croire que `EXISTS` ramène les colonnes de la seconde table : il ne renvoie que ce qui vient de la première.

## À retenir

- Une jointure semi se traduit en SQL par `EXISTS` ou `IN`.
- Elle répond à la question « y a-t-il au moins une correspondance ? ».
- Son contraire, la jointure anti, garde les lignes sans correspondance.
