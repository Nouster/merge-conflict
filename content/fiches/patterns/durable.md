---
mot: "DURABLE"
titre: "Durable"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une file durable garde sa définition après redémarrage."
    reponse: vrai
    explication: "Messages persistants aussi."
    phrase: "Écrire sur disque."
  - affirmation: "Durable signifie rapide."
    reponse: faux
    explication: "Il coûte."
    phrase: "Croire la mémoire durable."
---

## Définition

**Durable** : la donnée **survit à un redémarrage**.

## Analogie

Gravé dans la pierre.

## En Java

```java
class Dur { void write(java.io.FileOutputStream out) throws java.io.IOException { out.getFD().sync(); } }
```

## Pièges courants

- Croire la mémoire durable.
- Sans confirmation.

## À retenir

- Écrire sur disque.
- Répliquer.
