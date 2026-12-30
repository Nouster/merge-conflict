---
mot: REFACTOR
titre: "Refactoriser"
niveau: 2
voir_aussi: [REUSE, COHESION]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Refactoriser ne doit pas changer les résultats."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Même comportement, code plus clair."
  - affirmation: "Refactoriser sert à ajouter des fonctions."
    reponse: faux
    explication: "C'est une autre tâche."
    phrase: "Mélanger une refactorisation et une nouvelle fonction dans le même commit."
---

## Définition

Refactoriser, c'est **améliorer la structure du code sans changer son comportement**.

## Analogie

Ranger un atelier : les mêmes outils, mieux placés.

## En Java

```java
class Facture {
  private double ht;
  double ttc() { return ht * 1.2; } // calcul extrait dans une méthode
}
```

## Pièges courants

- Mélanger une refactorisation et une nouvelle fonction dans le même commit.
- Refactoriser sans aucun test.

## À retenir

- Même comportement, code plus clair.
- Par petites étapes vérifiées.
