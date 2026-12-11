---
mot: EXISTS
titre: EXISTS
niveau: 2
voir_aussi: [JOINTURE, WHERE, "NULL"]
docs:
  - titre: Documentation PostgreSQL – EXISTS
    url: https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-EXISTS
defis:
  - affirmation: "`NOT IN` et `NOT EXISTS` donnent toujours le même résultat."
    reponse: faux
    explication: "Avec un NULL dans la sous-requête, `NOT IN` renvoie un résultat vide."
    phrase: "Écrire `NOT IN (sous-requête)` quand la sous-requête peut contenir NULL : le résultat est vide. `NOT EXISTS` n'a pas ce piège."
  - affirmation: "`EXISTS` est vrai dès que la sous-requête renvoie au moins une ligne."
    reponse: vrai
    explication: "Le contenu des lignes importe peu."
    phrase: "Vrai si la sous-requête renvoie au moins une ligne."
---

## Définition

**`EXISTS`** teste si une **sous-requête renvoie au moins une ligne**. La base peut s'arrêter dès la première ligne trouvée, ce qui le rend efficace pour « les clients qui ont au moins une commande ».

## Analogie

Demander « quelqu'un a-t-il une question ? » : il suffit d'une main levée, inutile de les compter.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL);
INSERT INTO commande (id, client_id, montant) VALUES (10, 1, 42.0), (11, 1, 15.5), (12, 2, 99.9);

SELECT nom FROM client AS c
WHERE EXISTS (SELECT 1 FROM commande AS m WHERE m.client_id = c.id);   -- Ada, Alan
```

## Pièges courants

- Écrire `NOT IN (sous-requête)` quand la sous-requête peut contenir NULL : le résultat est vide. `NOT EXISTS` n'a pas ce piège.
- Oublier de relier la sous-requête à la requête principale (`m.client_id = c.id`).

## À retenir

- Vrai si la sous-requête renvoie au moins une ligne.
- `NOT EXISTS` plutôt que `NOT IN`.
