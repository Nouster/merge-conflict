---
mot: COMMIT
titre: COMMIT
niveau: 3
voir_aussi: [BEGIN, ROLLBACK, TRANSACTION]
docs:
  - titre: Documentation SQLite – Transactions
    url: https://www.sqlite.org/lang_transaction.html
defis:
  - affirmation: "Les autres connexions voient les changements avant le `COMMIT`."
    reponse: faux
    explication: "Pas avant : c'est le `COMMIT` qui les publie."
    phrase: "Les autres ne voient les changements qu'après le `COMMIT`."
  - affirmation: "Après un `COMMIT`, un `ROLLBACK` ne peut plus défaire la transaction."
    reponse: vrai
    explication: "Il faut une nouvelle transaction qui corrige."
    phrase: "Après un `COMMIT`, un `ROLLBACK` ne peut plus rien défaire."
---

## Définition

**`COMMIT`** **valide** la transaction ouverte par `BEGIN` : ses changements deviennent **visibles** pour les autres et **durables**.

## Analogie

Appuyer sur « Envoyer » : avant, c'est un brouillon ; après, c'est parti.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
BEGIN;
INSERT INTO client (nom) VALUES ('Ada');
INSERT INTO client (nom) VALUES ('Alan');
COMMIT;   -- les deux lignes deviennent visibles ensemble
```

## Pièges courants

- Valider trop tard : la transaction garde ses verrous et bloque les autres.
- Valider trop tôt, au milieu d'une opération qui devait rester groupée.

## À retenir

- Les autres ne voient les changements qu'après le `COMMIT`.
- Après un `COMMIT`, un `ROLLBACK` ne peut plus rien défaire.
