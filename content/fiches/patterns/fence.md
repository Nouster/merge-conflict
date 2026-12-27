---
mot: "FENCE"
titre: "Jeton de clôture"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La ressource refuse un jeton plus ancien que le dernier vu."
    reponse: vrai
    explication: "Protection."
    phrase: "La ressource vérifie."
  - affirmation: "Un bail suffit toujours."
    reponse: faux
    explication: "Une pause peut l'expirer."
    phrase: "Faire confiance au bail seul."
---

## Définition

Le **jeton de clôture** est un **numéro croissant** vérifié par la ressource.

## Analogie

Un ticket plus récent passe devant.

## En Java

```java
class Store { long last; boolean write(long token) { if (token < last) return false; last = token; return true; } }
```

## Pièges courants

- Faire confiance au bail seul.
- Vérifier côté client.

## À retenir

- La ressource vérifie.
- Croissant.
