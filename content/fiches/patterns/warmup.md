---
mot: "WARMUP"
titre: "Chauffe"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les premiers appels sont plus lents que les suivants."
    reponse: vrai
    explication: "Interprétation."
    phrase: "Mesurer après."
  - affirmation: "La chauffe rend le code plus lent."
    reponse: faux
    explication: "Plus rapide."
    phrase: "Mesurer les premières requêtes."
---

## Définition

La **chauffe** : le temps que le **JIT optimise** et les caches se remplissent.

## Analogie

Un sportif qui s'échauffe.

## En Java

```java
class Bench { void warm() { for (int i = 0; i < 10_000; i++) { } } }
```

## Pièges courants

- Mesurer les premières requêtes.
- Oublier la chauffe en production.

## À retenir

- Mesurer après.
- JMH.
