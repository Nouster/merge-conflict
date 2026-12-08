---
mot: INNER
titre: INNER JOIN
niveau: 2
voir_aussi: [JOINTURE, LEFT, ETRANGERE]
docs:
  - titre: Documentation PostgreSQL – Joined Tables
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN
defis:
  - affirmation: "Avec `INNER JOIN`, les clients sans commande disparaissent du résultat."
    reponse: vrai
    explication: "Il faut `LEFT JOIN` pour les garder."
    phrase: "Utiliser `INNER JOIN` pour « tous les clients et leurs commandes » : les clients sans commande manquent."
  - affirmation: "`JOIN` seul est un `LEFT JOIN`."
    reponse: faux
    explication: "C'est un `INNER JOIN`."
    phrase: "`JOIN` seul = `INNER JOIN`."
---

## Définition

**`INNER JOIN`** ne garde que les lignes qui ont une **correspondance des deux côtés**. Un client sans commande, ou une commande sans client, disparaît du résultat. C'est la jointure par défaut : `JOIN` seul veut dire `INNER JOIN`.

## Analogie

Une liste de couples de danse : seuls ceux qui ont trouvé un partenaire y figurent.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL);
INSERT INTO commande (id, client_id, montant) VALUES (10, 1, 42.0), (11, 1, 15.5), (12, 2, 99.9);

SELECT c.nom, m.montant
FROM client AS c
INNER JOIN commande AS m ON m.client_id = c.id;   -- Grace n'apparaît pas
```

## Pièges courants

- Utiliser `INNER JOIN` pour « tous les clients et leurs commandes » : les clients sans commande manquent.
- Oublier la condition `ON` : chaque ligne est combinée avec toutes les autres.

## À retenir

- Seulement les lignes qui correspondent des deux côtés.
- `JOIN` seul = `INNER JOIN`.
