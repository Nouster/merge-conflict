---
mot: "BEAT"
titre: "Battement"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sans battement pendant trop longtemps, le nœud est jugé en panne."
    reponse: vrai
    explication: "Par les autres."
    phrase: "Périodique."
  - affirmation: "Un heartbeat ne sert qu'à transférer des données."
    reponse: faux
    explication: "Il prouve la vie."
    phrase: "Confondre silence réseau et panne certaine."
---

## Définition

Un **heartbeat** est un **signal périodique** « je suis vivant ».

## Analogie

Le bip d'un moniteur cardiaque.

## En Java

```java
class Heartbeat {
    long last;
    boolean alive(long now) { return now - last < 30_000; }   // silence = mort
}
```

## Pièges courants

- Confondre silence réseau et panne certaine.
- Un intervalle trop court.

## À retenir

- Périodique.
- Absence = suspicion.
