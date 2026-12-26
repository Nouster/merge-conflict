---
mot: "SMELL"
titre: "Code smell"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un code avec une odeur peut fonctionner correctement."
    reponse: vrai
    explication: "C'est un indice."
    phrase: "Un smell invite à regarder."
  - affirmation: "Un code smell est toujours un bug."
    reponse: faux
    explication: "C'est un signe de conception."
    phrase: "Traiter chaque odeur comme une urgence."
---

## Définition

Un **code smell** est un **indice** d'un problème de conception, pas un bug.

## Analogie

Une odeur de brûlé : à vérifier avant qu'il y ait le feu.

## En Java

```java
class Report {
    void print(String a, String b, String c, String d, String e) { }   // trop de paramètres
}
```

## Pièges courants

- Traiter chaque odeur comme une urgence.
- Les ignorer toutes.

## À retenir

- Un smell invite à regarder.
- Le refactoring y répond.
