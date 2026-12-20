---
mot: DEADLOCK
titre: Interblocage
niveau: 3
voir_aussi: [TRANSACTION, ISOLATION, CONTENTION]
docs:
  - titre: PostgreSQL – Deadlocks
    url: https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS
defis:
  - affirmation: "Un deadlock se résout seul quand on attend assez longtemps."
    reponse: faux
    explication: "Il dure tant que la base n'annule pas l'une des transactions."
    phrase: "Garder une transaction ouverte longtemps : elle garde ses verrous et multiplie les risques."
  - affirmation: "Prendre les verrous toujours dans le même ordre évite beaucoup de deadlocks."
    reponse: vrai
    explication: "Deux transactions ne s'attendent plus mutuellement."
    phrase: "Verrous toujours pris dans le même ordre."
---

## Définition

Un **interblocage** (deadlock) : **deux transactions attendent chacune le verrou que l'autre détient**, aucune n'avance. La base détecte la situation et annule l'une des deux.

## Analogie

Deux voitures face à face dans une ruelle : chacune attend que l'autre recule.

## En pratique

```text
Transaction A : verrouille ligne 1, attend ligne 2
Transaction B : verrouille ligne 2, attend ligne 1
-> la base annule l'une des deux
```

## Pièges courants

- Garder une transaction ouverte longtemps : elle garde ses verrous et multiplie les risques.
- Ne pas prévoir de réessai : l'utilisateur voit une erreur au lieu d'un nouvel essai.

## À retenir

- Verrous toujours pris dans le même ordre.
- Prévoir un réessai.
