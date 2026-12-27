---
mot: "OUTBOUND"
titre: "Port sortant"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La dépendance va de l'adaptateur vers le port."
    reponse: vrai
    explication: "Inversion."
    phrase: "Le cœur le définit."
  - affirmation: "Le port sortant dépend de la base."
    reponse: faux
    explication: "La base le suit."
    phrase: "Définir le port côté infrastructure."
---

## Définition

Un **port sortant** est l'interface que le cœur **appelle** pour agir dehors.

## Analogie

La prise où brancher un appareil.

## En Java

```java
interface SendMail { void send(String to); }   // port sortant
```

## Pièges courants

- Définir le port côté infrastructure.
- Exposer des types techniques.

## À retenir

- Le cœur le définit.
- L'adaptateur l'implémente.
