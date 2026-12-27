---
mot: "POLTERGEIST"
titre: "Poltergeist"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Le supprimer simplifie le flux."
    reponse: vrai
    explication: "Rien n'est perdu."
    phrase: "Objet éphémère."
  - affirmation: "Un poltergeist porte la logique métier centrale."
    reponse: faux
    explication: "Il n'en a pas."
    phrase: "Le garder « pour l'organisation »."
---

## Définition

Le **poltergeist** : une classe **sans vraie responsabilité** qui ne fait que lancer d'autres.

## Analogie

Un messager inutile.

## En Java

```java
class Worker { void work() { } }
class Launcher { void go() { new Worker().work(); } }   // à supprimer
```

## Pièges courants

- Le garder « pour l'organisation ».
- Créer des gestionnaires vides.

## À retenir

- Objet éphémère.
- Appeler directement.
