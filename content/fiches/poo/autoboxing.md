---
mot: AUTOBOXING
titre: "Autoboxing"
niveau: 3
voir_aussi: [UNBOXING, INTEGER]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "`List<Integer>` accepte un `int` grâce à l'autoboxing."
    reponse: vrai
    explication: "Java convertit seul."
    phrase: "Automatique."
  - affirmation: "L'autoboxing n'a aucun coût."
    reponse: faux
    explication: "Des allocations sont possibles."
    phrase: "L'utiliser dans une boucle chaude sans le voir."
---

## Définition

L'autoboxing **emballe automatiquement un primitif** dans sa classe enveloppe.

## Analogie

Mettre une pièce dans un sachet pour la ranger.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.List<Integer> l = new java.util.ArrayList<>();
    l.add(1); // autoboxing
  }
}
```

## Pièges courants

- L'utiliser dans une boucle chaude sans le voir.
- Comparer les enveloppes avec `==`.

## À retenir

- Automatique.
- Il crée parfois des objets.
