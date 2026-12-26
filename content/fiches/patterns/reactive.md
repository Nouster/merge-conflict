---
mot: "REACTIVE"
titre: "Réactif"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "L'abonné demande combien il peut traiter."
    reponse: vrai
    explication: "`request(n)`."
    phrase: "Asynchrone et non bloquant."
  - affirmation: "Le producteur réactif inonde toujours l'abonné."
    reponse: faux
    explication: "Non."
    phrase: "Bloquer un thread réactif."
---

## Définition

La programmation **réactive** traite des **flux asynchrones** avec contre-pression.

## Analogie

Un tapis qui ralentit quand on sature.

## En Java

```java
class Pub {
    java.util.concurrent.SubmissionPublisher<Integer> flux = new java.util.concurrent.SubmissionPublisher<>();   // flux
}
```

## Pièges courants

- Bloquer un thread réactif.
- Ignorer les erreurs du flux.

## À retenir

- Asynchrone et non bloquant.
- Contre-pression.
