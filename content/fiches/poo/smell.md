---
mot: SMELL
titre: Code smell
niveau: 3
voir_aussi: [GODCLASS, COUPLAGE, COHESION, DEMETER]
docs:
  - titre: Refactoring Guru – Code smells
    url: https://refactoring.guru/refactoring/smells
defis:
  - affirmation: "Un code smell est un bug qui fait planter le programme."
    reponse: faux
    explication: "Le code fonctionne : c'est un signe que la conception pourrait poser problème."
    phrase: "Le traiter comme une règle absolue : parfois, un peu d'odeur est un compromis acceptable."
  - affirmation: "On corrige un code smell par du refactoring."
    reponse: vrai
    explication: "On change la structure sans changer le comportement."
    phrase: "Signal à étudier, pas un bug."
---

## Définition

Un **code smell** (« mauvaise odeur ») est un **symptôme dans le code** qui suggère un problème de conception : méthode trop longue, trop de paramètres, classe énorme, code dupliqué. Ce n'est pas un bug, mais il **coûtera cher plus tard**.

## Analogie

Une odeur dans la cuisine : rien n'est cassé, mais quelque chose cloche.

## En Java

```java
class Demo {
    // Odeur : trop de paramètres
    void inscrire(String nom, String prenom, String mail, String rue, String ville, int cp) { }

    // Mieux : on regroupe ce qui va ensemble
    record Adresse(String rue, String ville, int cp) { }
    void inscrire(String nom, String prenom, String mail, Adresse adresse) { }
}
```

## Pièges courants

- Le traiter comme une règle absolue : parfois, un peu d'odeur est un compromis acceptable.
- Réécrire sans tests : on risque de casser ce qui fonctionnait.

## À retenir

- Signal à étudier, pas un bug.
- On le corrige avec des tests et du refactoring.
