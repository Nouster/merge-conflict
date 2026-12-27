---
mot: "AGENT"
titre: "Agent"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le navigateur est un « user agent »."
    reponse: vrai
    explication: "Il agit pour l'utilisateur."
    phrase: "Il a un but."
  - affirmation: "Un agent ne fait jamais d'action."
    reponse: faux
    explication: "Il agit."
    phrase: "Lui donner trop de droits."
---

## Définition

Un **agent** est un **programme qui agit pour le compte** d'un utilisateur ou d'un système.

## Analogie

Un mandataire qui fait vos démarches.

## En Java

```java
interface Agent { void act(String goal); }   // agit à votre place
```

## Pièges courants

- Lui donner trop de droits.
- Ne pas tracer ses actions.

## À retenir

- Il a un but.
- Il agit dans son environnement.
