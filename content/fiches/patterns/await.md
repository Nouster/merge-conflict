---
mot: "AWAIT"
titre: "await"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une version avec délai évite de bloquer pour toujours."
    reponse: vrai
    explication: "`await(t, unit)`."
    phrase: "Attendre avec délai."
  - affirmation: "`await` sur un latch peut se réinitialiser."
    reponse: faux
    explication: "Il ne sert qu'une fois."
    phrase: "Attendre sans délai."
---

## Définition

`await` **attend une condition ou un résultat**.

## Analogie

Attendre le feu vert.

## En Java

```java
class Wait2 { void go(java.util.concurrent.CountDownLatch l) throws InterruptedException { l.await(); } }
```

## Pièges courants

- Attendre sans délai.
- Ignorer l'interruption.

## À retenir

- Attendre avec délai.
- Gérer `InterruptedException`.
