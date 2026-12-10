---
mot: OUTER
titre: OUTER
niveau: 2
voir_aussi: [LEFT, FULL, RIGHT]
docs:
  - titre: Documentation SQLite – SELECT (jointures)
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`LEFT OUTER JOIN` et `LEFT JOIN` donnent des résultats différents."
    reponse: faux
    explication: "Ils sont identiques : `OUTER` est facultatif."
    phrase: "`OUTER` est facultatif."
  - affirmation: "`INNER JOIN` n'est pas une jointure externe."
    reponse: vrai
    explication: "Il perd les lignes sans partenaire."
    phrase: "Une jointure externe garde les lignes sans partenaire."
---

## Définition

**`OUTER`** marque une **jointure externe** : `LEFT`, `RIGHT` ou `FULL OUTER JOIN`. Elle garde aussi les lignes **sans partenaire**, avec des `NULL`. Le mot est facultatif.

## Analogie

Une liste d'invités où l'on garde aussi ceux qui n'ont pas répondu, avec une case vide.

## En pratique

```sql
CREATE TABLE client (id INTEGER, nom TEXT);
CREATE TABLE commande (client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO commande VALUES (1);
SELECT nom FROM client LEFT OUTER JOIN commande ON commande.client_id = client.id;   -- Ada, Alan
```

## Pièges courants

- Croire que `OUTER` change le résultat : il ne fait qu'expliciter.
- Croire que `JOIN` seul est externe : c'est un `INNER JOIN`.

## À retenir

- `OUTER` est facultatif.
- Une jointure externe garde les lignes sans partenaire.
