---
mot: NPLUSUN
titre: Problème N+1
niveau: 3
voir_aussi: [ORM, JOINTURE, LOT]
docs:
  - titre: Use The Index, Luke – Le problème N+1
    url: https://use-the-index-luke.com/sql/join/nested-loops-join-n1-problem
defis:
  - affirmation: "Le problème N+1 vient d'une requête trop complexe."
    reponse: faux
    explication: "Il vient de trop de requêtes simples, une par élément."
    phrase: "N+1, c'est une requête pour la liste puis une par élément."
  - affirmation: "Une jointure ou un `IN (...)` remplace les N requêtes par une seule."
    reponse: vrai
    explication: "Un seul aller-retour."
    phrase: "Une jointure ou un `IN (...)` remplace les N requêtes par une seule."
---

## Définition

Le **problème N+1** : une requête pour charger **N** éléments, puis **une requête par élément** pour charger ses détails. 100 clients donnent 101 requêtes. C'est un piège classique des ORM.

## Analogie

Faire 100 allers-retours à la boulangerie pour 100 croissants au lieu d'une commande groupée.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER, montant REAL);
-- N+1 : SELECT * FROM commande WHERE client_id = ? … répété pour chaque client
-- En une fois :
SELECT c.nom, co.montant FROM client c LEFT JOIN commande co ON co.client_id = c.id;
```

## Pièges courants

- Ne pas regarder les requêtes que génère l'ORM : le N+1 reste invisible jusqu'à la production.
- Tester avec 3 lignes : le problème n'apparaît qu'avec beaucoup de données.

## À retenir

- N+1, c'est une requête pour la liste puis une par élément.
- Une jointure ou un `IN (...)` remplace les N requêtes par une seule.
