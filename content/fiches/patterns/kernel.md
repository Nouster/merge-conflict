---
mot: "KERNEL"
titre: "Noyau"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un noyau partagé couple les deux équipes."
    reponse: vrai
    explication: "Il doit rester petit."
    phrase: "Petit et stable."
  - affirmation: "Le noyau partagé peut évoluer librement d'un seul côté."
    reponse: faux
    explication: "Il faut l'accord."
    phrase: "L'agrandir sans limite."
---

## Définition

Le **Shared Kernel** : un **petit modèle partagé** par deux contextes.

## Analogie

Une clause commune à deux contrats.

## En Java

```java
record Money(int cents) { }   // partagé par deux contextes
```

## Pièges courants

- L'agrandir sans limite.
- Le changer sans prévenir l'autre équipe.

## À retenir

- Petit et stable.
- Accord des deux équipes.
