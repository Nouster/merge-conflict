---
mot: "SUBSYSTEM"
titre: "Sous-système"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La façade ne cache pas l'accès direct pour les cas avancés."
    reponse: vrai
    explication: "Il reste possible."
    phrase: "La façade simplifie."
  - affirmation: "Le sous-système doit connaître la façade."
    reponse: faux
    explication: "Il l'ignore."
    phrase: "Exposer ses classes à tout le monde."
---

## Définition

Un **sous-système** est un **groupe de classes** au service d'une fonction.

## Analogie

La tuyauterie derrière un mur.

## En Java

```java
class Decoder { void decode() { } }
class Encoder { void encode() { } }
class Converter { void run() { new Decoder().decode(); new Encoder().encode(); } }   // façade
```

## Pièges courants

- Exposer ses classes à tout le monde.
- Faire dépendre le sous-système de la façade.

## À retenir

- La façade simplifie.
- Le sous-système reste utilisable.
