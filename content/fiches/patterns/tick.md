---
mot: "TICK"
titre: "Tic"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'horloge de Lamport respecte la causalité."
    reponse: vrai
    explication: "À la réception on prend le max."
    phrase: "Causalité."
  - affirmation: "Elle donne l'heure réelle."
    reponse: faux
    explication: "Non."
    phrase: "Se fier aux horloges murales pour l'ordre."
---

## Définition

Un **tic** d'horloge logique **numérote les événements**.

## Analogie

Le compteur d'un métronome.

## En Java

```java
class Lamport { long clock; long tick() { return ++clock; } long receive(long other) { clock = Math.max(clock, other) + 1; return clock; } }
```

## Pièges courants

- Se fier aux horloges murales pour l'ordre.
- Oublier le max à la réception.

## À retenir

- Causalité.
- Max plus un.
