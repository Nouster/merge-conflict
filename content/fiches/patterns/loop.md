---
mot: "LOOP"
titre: "Boucle"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "Refactoring.Guru – Iterator"
    url: https://refactoring.guru/fr/design-patterns/iterator
defis:
  - affirmation: "Une boucle `while` peut ne jamais s'exécuter."
    reponse: vrai
    explication: "Si la condition est fausse au départ."
    phrase: "Une boucle a une condition d'arrêt."
  - affirmation: "Une boucle `while` s'exécute toujours au moins une fois."
    reponse: faux
    explication: "C'est `do while`."
    phrase: "Oublier de faire avancer la condition et boucler sans fin."
---

## Définition

Une **boucle** **répète** des instructions tant qu'une condition tient.

## Analogie

Faire le tour d'un stade un nombre donné de fois.

## En Java

```java
class Sum {
    int of(int[] values) {
        int total = 0;
        for (int v : values) total += v;   // boucle
        return total;
    }
}
```

## Pièges courants

- Oublier de faire avancer la condition et boucler sans fin.
- Se tromper d'un cran sur les bornes.

## À retenir

- Une boucle a une condition d'arrêt.
- Le for-each évite les indices.
