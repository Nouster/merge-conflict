---
mot: SERIALIZE
titre: SERIALIZE
niveau: 3
voir_aussi: [LOCK, CONCURRENCY, ROLLBACK]
docs:
  - titre: PostgreSQL – Niveaux d'isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
  - affirmation: "Une erreur de sérialisation demande de rejouer la transaction."
    reponse: vrai
    explication: "La base annule la transaction ; l'application la refait."
    phrase: "L'application doit réessayer la transaction."
  - affirmation: "Le niveau SERIALIZABLE ne peut jamais provoquer d'erreur."
    reponse: faux
    explication: "Pour garantir l'ordre équivalent, PostgreSQL peut annuler une transaction."
    phrase: "Cette erreur n'est pas un bug : l'application doit réessayer la transaction."
---

## Définition

Le niveau d'isolation **SERIALIZABLE** garantit que le résultat de transactions concurrentes équivaut à une exécution l'une après l'autre. Si ce n'est pas possible, PostgreSQL annule une transaction avec une erreur de sérialisation.

## Analogie

Deux personnes qui réservent le même siège : le système refuse la seconde réservation et lui demande de revoir le plan.

## En pratique

```text
-- PostgreSQL, session concurrente
ERROR: could not serialize access
due to concurrent update
-- la transaction est annulée : il faut la rejouer
```

## Pièges courants

- Cette erreur n'est pas un bug : l'application doit réessayer la transaction.
- Le niveau SERIALIZABLE coûte plus cher que READ COMMITTED ; ne le choisir que si l'ordre compte.

## À retenir

- SERIALIZABLE garantit un ordre équivalent à une exécution séquentielle.
- L'erreur de sérialisation demande de rejouer la transaction.
- La transaction annulée repart d'un `ROLLBACK`.
- L'application doit réessayer la transaction.
