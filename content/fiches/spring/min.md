---
mot: MIN
titre: "Tas min (min-heap)"
niveau: 3
voir_aussi: ["HEAP", "PREFIXES"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Dans un tas min, la racine est la plus petite valeur."
    reponse: vrai
    explication: "C'est la propriété qui définit le tas min."
    phrase: "Racine = plus petit élément"
  - affirmation: "Dans un tas min, la racine est la plus grande valeur."
    reponse: faux
    explication: "C'est le cas du tas max."
    phrase: "Le tas garantit une liste entièrement triée"
---

## Définition

Un **tas min** est un tas dont la racine contient la **plus petite valeur**.

## Analogie

Comme une pile de dossiers où le plus urgent est toujours posé en haut.

## En Java

```java
void demo() {
    PriorityQueue<Integer> tas = new PriorityQueue<>(); // tas min par défaut
    tas.add(5); tas.add(2);
    int premier = tas.peek(); // 2
}
```

## Pièges courants

- Le tas garantit une liste entièrement triée
- La racine d'un tas min est la plus grande valeur

## À retenir

- Racine = plus petit élément
- Seule la racine est garantie
