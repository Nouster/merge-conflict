---
mot: "HEAP"
titre: "Tas"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Des références oubliées empêchent la libération."
    reponse: vrai
    explication: "Fuite mémoire."
    phrase: "Partagé entre threads."
  - affirmation: "Les variables locales primitives vivent dans le tas."
    reponse: faux
    explication: "Sur la pile."
    phrase: "Croire qu'il est infini."
---

## Définition

Le **tas** (heap) contient les **objets** créés pendant l'exécution.

## Analogie

Un grand entrepôt partagé.

## En Java

```java
class Alloc {
    int[] data = new int[100];   // alloué sur le tas
}
```

## Pièges courants

- Croire qu'il est infini.
- Retenir des objets inutiles.

## À retenir

- Partagé entre threads.
- Nettoyé par le GC.
