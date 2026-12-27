---
mot: "LATCH"
titre: "Verrou à compte"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un latch à zéro ne se réarme pas."
    reponse: vrai
    explication: "Utiliser une barrière."
    phrase: "Usage unique."
  - affirmation: "Il se remet à 3 tout seul."
    reponse: faux
    explication: "Non."
    phrase: "Oublier `countDown` en cas d'erreur."
---

## Définition

Un **latch** libère les attentes **quand le compte atteint zéro**.

## Analogie

La barrière d'un péage qui s'ouvre après N pièces.

## En Java

```java
class Latch2 { java.util.concurrent.CountDownLatch l = new java.util.concurrent.CountDownLatch(3); }
```

## Pièges courants

- Oublier `countDown` en cas d'erreur.
- Réutiliser.

## À retenir

- Usage unique.
- `finally`.
