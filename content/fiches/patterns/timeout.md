---
mot: "TIMEOUT"
titre: "Délai maximal"
niveau: 2
voir_aussi: ["VALUE", "BREAKER", "PRESENTER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Sans délai maximal, un service lent peut bloquer des threads."
    reponse: vrai
    explication: "Ils s'accumulent."
    phrase: "Tout appel distant en a un."
  - affirmation: "Un appel réseau s'arrête toujours vite sans réglage."
    reponse: faux
    explication: "Pas forcément."
    phrase: "Ne pas en fixer et bloquer indéfiniment."
---

## Définition

Un **timeout** fixe la **durée maximale d'attente** d'une opération.

## Analogie

Raccrocher après dix sonneries.

## En Java

```java
class Call {
    java.time.Duration timeout = java.time.Duration.ofSeconds(2);   // au-delà : abandon
}
```

## Pièges courants

- Ne pas en fixer et bloquer indéfiniment.
- Le choisir plus court que le temps normal.

## À retenir

- Tout appel distant en a un.
- On gère l'échec.
