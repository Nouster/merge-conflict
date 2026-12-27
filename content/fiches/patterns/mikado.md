---
mot: "MIKADO"
titre: "Méthode Mikado"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Après un essai raté, on annule et on traite le prérequis noté."
    reponse: vrai
    explication: "Le code reste vert."
    phrase: "Essayer, noter, annuler."
  - affirmation: "La méthode Mikado laisse le code cassé jusqu'au bout."
    reponse: faux
    explication: "On revient en arrière."
    phrase: "Garder le code cassé des jours."
---

## Définition

La **méthode Mikado** : un **graphe de prérequis** pour refactorer sans casser longtemps.

## Analogie

Retirer les baguettes du dessus d'abord.

## En Java

```java
class Plan {
    java.util.List<String> prerequisites = new java.util.ArrayList<>();   // feuilles à traiter d'abord
}
```

## Pièges courants

- Garder le code cassé des jours.
- Oublier d'annuler l'essai.

## À retenir

- Essayer, noter, annuler.
- Commencer par les feuilles.
