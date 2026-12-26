---
mot: "HALF"
titre: "Semi-ouvert"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un échec en semi-ouvert rouvre le circuit."
    reponse: vrai
    explication: "Immédiatement."
    phrase: "Sondes limitées."
  - affirmation: "Semi-ouvert bloque tout."
    reponse: faux
    explication: "Il laisse des sondes."
    phrase: "Envoyer tout le trafic d'un coup."
---

## Définition

L'état **half-open** d'un disjoncteur laisse passer **quelques essais**.

## Analogie

Entrouvrir la porte.

## En Java

```java
class Breaker2 { enum State { CLOSED, OPEN, HALF_OPEN } }
```

## Pièges courants

- Envoyer tout le trafic d'un coup.
- Ne jamais réessayer.

## À retenir

- Sondes limitées.
- Succès : refermer.
