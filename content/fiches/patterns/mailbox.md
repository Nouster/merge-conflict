---
mot: "MAILBOX"
titre: "Boîte aux lettres"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "L'acteur traite ses messages en série."
    reponse: vrai
    explication: "Pas de verrou."
    phrase: "Un message à la fois."
  - affirmation: "Un acteur traite tous les messages en parallèle."
    reponse: faux
    explication: "Un à la fois."
    phrase: "Laisser grandir sans limite."
---

## Définition

La **boîte aux lettres** d'un acteur **file les messages** à traiter.

## Analogie

Le courrier dans la boîte.

## En Java

```java
class Actor { java.util.Queue<String> mailbox = new java.util.ArrayDeque<>(); void tell(String m) { mailbox.add(m); } }
```

## Pièges courants

- Laisser grandir sans limite.
- Partager l'état entre acteurs.

## À retenir

- Un message à la fois.
- Borner.
