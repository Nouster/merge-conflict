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
    phrase: "Confondre tas min et tas max : ici, la racine est la plus petite valeur."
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

- Croire le tas entièrement trié : seule la racine est garantie.
- Confondre tas min et tas max : ici, la racine est la plus petite valeur.

## À retenir

- Racine = plus petit élément
- Seule la racine est garantie
