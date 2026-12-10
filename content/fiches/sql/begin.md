---
mot: BEGIN
titre: BEGIN
niveau: 3
voir_aussi: [TRANSACTION, COMMIT, ROLLBACK]
docs:
  - titre: Documentation SQLite – Transactions
    url: https://www.sqlite.org/lang_transaction.html
defis:
  - affirmation: "Sans `BEGIN`, les instructions sont groupées jusqu'au prochain `COMMIT`."
    reponse: faux
    explication: "Sans `BEGIN`, chacune est validée seule."
    phrase: "Sans `BEGIN`, chaque instruction est validée seule."
  - affirmation: "`BEGIN` ouvre une transaction qui finit par `COMMIT` ou `ROLLBACK`."
    reponse: vrai
    explication: "Entre les deux, tout forme un bloc."
    phrase: "`BEGIN` ouvre une transaction qui finit par `COMMIT` ou `ROLLBACK`."
---

## Définition

**`BEGIN`** ouvre une **transaction** : les instructions suivantes forment un bloc, validé par `COMMIT` ou annulé par `ROLLBACK`.

## Analogie

Le « top départ » d'un relais : tant que la ligne d'arrivée n'est pas franchie, rien n'est acquis.

## En pratique

```sql
CREATE TABLE stock (produit TEXT PRIMARY KEY, qte INTEGER);
INSERT INTO stock VALUES ('stylo', 10);
BEGIN;
UPDATE stock SET qte = qte - 3 WHERE produit = 'stylo';
ROLLBACK;
SELECT qte FROM stock;   -- 10 : rien n'a été gardé
```

## Pièges courants

- Ouvrir une transaction et l'oublier : les verrous restent posés.
- Faire une longue tâche (appel réseau, saisie) au milieu d'une transaction.

## À retenir

- `BEGIN` ouvre une transaction qui finit par `COMMIT` ou `ROLLBACK`.
- Sans `BEGIN`, chaque instruction est validée seule.
