---
mot: LABEL
titre: "Étiquette"
niveau: 2
voir_aussi: [BREAK, LOOP]
docs:
  - titre: "The Java Tutorials – Branching Statements"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html
defis:
  - affirmation: "`break` avec étiquette sort de plusieurs boucles."
    reponse: vrai
    explication: "On nomme la boucle visée."
    phrase: "Elle vise une boucle englobante."
  - affirmation: "Java a un `goto` libre."
    reponse: faux
    explication: "Le mot est réservé mais inutilisé."
    phrase: "L'utiliser à la place d'une méthode."
---

## Définition

Une étiquette **nomme une boucle** pour la viser avec `break` ou `continue`.

## Analogie

Un panneau pour indiquer quelle porte sortir.

## En Java

```java
class Exemple {
  void exemple() {
    dehors:
    for (int i = 0; i < 3; i++)
      for (int j = 0; j < 3; j++)
        if (j == 2) break dehors;
  }
}
```

## Pièges courants

- L'utiliser à la place d'une méthode.
- Croire que c'est un `goto`.

## À retenir

- Elle vise une boucle englobante.
- À employer rarement.
