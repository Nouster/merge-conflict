---
mot: BREAK
titre: "Mot-clé break"
niveau: 1
voir_aussi: [CONTINUE, LOOP, SWITCH]
docs:
  - titre: "The Java Tutorials – Branching Statements"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html
defis:
  - affirmation: "`break` met fin à la boucle qui le contient."
    reponse: vrai
    explication: "Il passe à la suite de la boucle."
    phrase: "Sort de la structure la plus proche."
  - affirmation: "`break` sort de la méthode."
    reponse: faux
    explication: "C'est `return` qui fait cela."
    phrase: "Croire que `break` sort de toutes les boucles imbriquées."
---

## Définition

`break` **quitte immédiatement** la boucle ou le `switch` le plus proche.

## Analogie

Sortir d'un manège avant la fin du tour.

## En Java

```java
class Exemple {
  void exemple() {
    for (int i = 0; i < 10; i++) {
      if (i == 3) break; // on sort
    }
  }
}
```

## Pièges courants

- Croire que `break` sort de toutes les boucles imbriquées.
- Confondre avec `continue`.

## À retenir

- Sort de la structure la plus proche.
- Une étiquette permet de viser plus loin.
