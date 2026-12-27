---
mot: "ACK"
titre: "Accusé de réception"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un message non acquitté peut être redonné."
    reponse: vrai
    explication: "Traitement idempotent."
    phrase: "Acquitter après traitement."
  - affirmation: "Acquitter avant traitement est sans risque."
    reponse: faux
    explication: "Un crash le perd."
    phrase: "Acquitter avant de traiter."
---

## Définition

Un **ACK** **confirme la réception** d'un message.

## Analogie

Signer un accusé de réception.

## En Java

```java
interface Delivery { void ack(); void reject(); }   // confirmer ou refuser
```

## Pièges courants

- Acquitter avant de traiter.
- Ne jamais acquitter.

## À retenir

- Acquitter après traitement.
- Sinon redistribution.
