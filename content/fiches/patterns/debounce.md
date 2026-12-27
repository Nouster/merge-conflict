---
mot: "DEBOUNCE"
titre: "Anti-rebond"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Debounce repousse l'action à chaque nouvel événement."
    reponse: vrai
    explication: "D'où le silence."
    phrase: "Après le calme."
  - affirmation: "Debounce exécute à intervalle fixe pendant la rafale."
    reponse: faux
    explication: "C'est throttle."
    phrase: "Le confondre avec throttle."
---

## Définition

Le **debounce** attend un **silence** avant d'agir.

## Analogie

Attendre qu'on ait fini de parler.

## En Java

```java
class Debounce {
    long last;
    boolean fire(long now) { boolean ok = now - last > 300; last = now; return ok; }
}
```

## Pièges courants

- Le confondre avec throttle.
- Un délai trop long.

## À retenir

- Après le calme.
- Throttle : cadence fixe.
