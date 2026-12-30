---
mot: "SPIN"
titre: "Rotation"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Tourner consomme du processeur."
    reponse: vrai
    explication: "D'où la limite."
    phrase: "Attentes très courtes."
  - affirmation: "L'attente active économise le processeur."
    reponse: faux
    explication: "Elle en consomme."
    phrase: "Attendre longtemps en boucle."
---

## Définition

L'**attente active** : tourner en boucle **sans céder** le processeur.

## Analogie

Faire les cent pas devant la porte.

## En Java

```java
class Spin {
    void await(java.util.concurrent.atomic.AtomicBoolean flag) { while (!flag.get()) Thread.onSpinWait(); }
}
```

## Pièges courants

- Attendre longtemps en boucle.
- L'utiliser avec un seul cœur.

## À retenir

- Attentes très courtes.
- Sinon bloquer.
