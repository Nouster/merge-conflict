---
mot: "EVENT"
titre: "Événement"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Observer"
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un événement annonce quelque chose qui a déjà eu lieu."
    reponse: vrai
    explication: "D'où le nom au passé."
    phrase: "Il décrit un fait."
  - affirmation: "Un événement ordonne à un destinataire précis d'agir."
    reponse: faux
    explication: "C'est une commande."
    phrase: "Le nommer comme un ordre."
---

## Définition

Un **événement** décrit **un fait passé** qu'on annonce.

## Analogie

La cloche qui signale que le four a fini.

## En Java

```java
record OrderPaid(long orderId) { }   // nommé au passé
```

## Pièges courants

- Le nommer comme un ordre.
- Le rendre modifiable.

## À retenir

- Il décrit un fait.
- Plusieurs abonnés peuvent réagir.
