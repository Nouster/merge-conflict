---
mot: "SEGREGATE"
titre: "Séparer"
niveau: 2
voir_aussi: ["EXPLICIT", "POSTEL", "HOLLYWOOD"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un client ne doit pas dépendre de méthodes qu'il n'utilise pas."
    reponse: vrai
    explication: "ISP."
    phrase: "Selon le client."
  - affirmation: "Une interface large évite le couplage."
    reponse: faux
    explication: "Elle l'augmente."
    phrase: "Une interface fourre-tout."
---

## Définition

**Séparer les interfaces** (ISP) : des **contrats petits et ciblés**.

## Analogie

Des télécommandes simples plutôt qu'une énorme.

## En Java

```java
interface Printer { void print(); }
interface Scanner { void scan(); }   // pas de Machine obèse
```

## Pièges courants

- Une interface fourre-tout.
- Une interface par méthode sans raison.

## À retenir

- Selon le client.
- Pas de méthode vide.
