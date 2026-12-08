---
mot: VUE
titre: Vue
niveau: 2
voir_aussi: [SCHEMA, SELECT, JOINTURE]
docs:
  - titre: Documentation PostgreSQL – CREATE VIEW
    url: https://www.postgresql.org/docs/current/sql-createview.html
defis:
  - affirmation: "Une vue simple accélère la requête qu'elle contient."
    reponse: faux
    explication: "Elle est réexécutée à chaque fois."
    phrase: "Croire qu'une vue simple accélère une requête : elle est réexécutée à chaque fois."
  - affirmation: "Une vue matérialisée peut être périmée."
    reponse: vrai
    explication: "Elle est stockée et doit être rafraîchie."
    phrase: "Matérialisée = stockée, à rafraîchir."
---

## Définition

Une **vue** est une **requête enregistrée** sous un nom, qu'on interroge comme une table. Elle simplifie des requêtes complexes, cache des colonnes sensibles et offre une interface stable si les tables changent. Une vue ne stocke rien, sauf une **vue matérialisée** qui garde le résultat et doit être rafraîchie.

## Analogie

Une vitrine de magasin : on y voit une sélection du stock, mise en scène, sans accéder à la réserve.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris'), (3, 'Grace', 'Lyon');

CREATE VIEW client_lyonnais AS
    SELECT id, nom FROM client WHERE ville = 'Lyon';
SELECT * FROM client_lyonnais;    -- Ada, Grace
```

## Pièges courants

- Empiler des vues sur des vues : performances imprévisibles.
- Croire qu'une vue simple accélère une requête : elle est réexécutée à chaque fois.
- Oublier qu'une vue matérialisée peut être périmée.

## À retenir

- Requête enregistrée, interrogée comme une table.
- Simplifie, cache, stabilise.
- Matérialisée = stockée, à rafraîchir.
