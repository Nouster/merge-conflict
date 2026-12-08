---
mot: EXPLAIN
titre: EXPLAIN
niveau: 3
voir_aussi: [INDEX, TRANSACTION, CURSEUR]
docs:
  - titre: Documentation PostgreSQL – Using EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "Un plan lu sur dix lignes peut différer de celui sur un million."
    reponse: vrai
    explication: "La base choisit selon le volume."
    phrase: "Lire le plan sur une table de dix lignes : la base choisit autrement quand il y en a un million."
  - affirmation: "`EXPLAIN` exécute la requête et la rend plus rapide."
    reponse: faux
    explication: "Il montre le plan ; `EXPLAIN ANALYZE` donne les temps réels."
    phrase: "Montre comment la base exécute la requête."
---

## Définition

**`EXPLAIN`** affiche le **plan d'exécution** d'une requête : comment la base compte s'y prendre. On y voit si elle **parcourt toute la table** ou si elle **utilise un index**, et dans quel ordre elle fait les jointures.

## Analogie

Demander son itinéraire au GPS avant de partir : on voit s'il prend l'autoroute ou traverse chaque village.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id), montant REAL, date TEXT);
CREATE INDEX idx_commande_client ON commande(client_id);

EXPLAIN QUERY PLAN
SELECT * FROM commande WHERE client_id = 7;   -- SEARCH commande USING INDEX idx_commande_client
```

## Pièges courants

- Optimiser au hasard sans lire le plan : on ajoute des index inutiles.
- Lire le plan sur une table de dix lignes : la base choisit autrement quand il y en a un million.

## À retenir

- Montre comment la base exécute la requête.
- Chercher les parcours complets de grosses tables.
- PostgreSQL : `EXPLAIN ANALYZE` pour les temps réels.
