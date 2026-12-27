---
mot: "CURRYING"
titre: "Curryfication"
niveau: 2
voir_aussi: ["EXPLICIT", "POSTEL", "HOLLYWOOD"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "`add.apply(1)` renvoie une nouvelle fonction."
    reponse: vrai
    explication: "Réutilisable."
    phrase: "Une fonction par argument."
  - affirmation: "La curryfication exécute tout de suite la somme."
    reponse: faux
    explication: "Elle renvoie une fonction."
    phrase: "La confondre avec l'application partielle."
---

## Définition

La **curryfication** transforme `f(a, b)` en **`f(a)(b)`**.

## Analogie

Commander un plat ingrédient après ingrédient.

## En Java

```java
class Curry {
    java.util.function.Function<Integer, java.util.function.Function<Integer, Integer>> add = a -> b -> a + b;
    int three() { return add.apply(1).apply(2); }
}
```

## Pièges courants

- La confondre avec l'application partielle.
- En abuser en Java.

## À retenir

- Une fonction par argument.
- Réutiliser la première.
