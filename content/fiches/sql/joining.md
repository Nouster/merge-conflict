---
mot: JOINING
titre: JOINING
niveau: 2
voir_aussi: [JOIN, EQUIJOIN]
docs:
  - titre: Documentation PostgreSQL – expressions de table et jointures
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
defis:
  - affirmation: "Un JOIN garde toujours toutes les lignes de la première table."
    reponse: faux
    explication: "Une jointure interne ne garde que les lignes qui ont une correspondance."
    phrase: "Croire qu'un `JOIN` garde les clients sans commande : une jointure interne ne garde que les correspondances."
  - affirmation: "`JOIN … ON` combine les lignes qui respectent la condition."
    reponse: vrai
    explication: "Le ON fixe la règle de rapprochement entre les deux tables."
    phrase: "`JOIN … ON` combine les lignes qui respectent la condition."
---

## Définition

En anglais, *joining* désigne l'action de réunir les lignes de plusieurs tables. En SQL, on le fait avec `JOIN` : une jointure combine les lignes de deux tables quand la condition du `ON` est vraie.

## Analogie

Relier une fiche client à ses commandes grâce au numéro de client, comme deux listes qu'on rapproche par un numéro commun.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, montant REAL);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (10, 1, 30.0), (11, 1, 12.5);

SELECT client.nom, commande.montant
FROM client
JOIN commande ON commande.client_id = client.id;
```

## Pièges courants

- Oublier le `ON` : selon le moteur, la requête échoue ou renvoie un produit cartésien.
- Croire qu'un `JOIN` garde les clients sans commande : une jointure interne ne garde que les correspondances.

## À retenir

- `JOIN … ON` combine les lignes qui respectent la condition.
- Une jointure sans correspondance ne donne aucune ligne.
- Le `LEFT JOIN` garde les lignes de gauche sans correspondance.
