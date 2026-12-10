---
mot: METHODREF
titre: Référence de méthode
niveau: 3
voir_aussi: [LAMBDA, STREAM, CONSUMER]
docs:
  - titre: The Java Tutorials – Références de méthode
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html
defis:
  - affirmation: "`String::length` appelle la méthode `length` tout de suite."
    reponse: faux
    explication: "Elle désigne la méthode, qui sera appelée plus tard, au bon moment."
    phrase: "Forcer la forme quand la lambda fait autre chose qu'un appel : une lambda reste plus claire."
  - affirmation: "Une référence de méthode remplace une lambda qui ne fait qu'appeler une méthode."
    reponse: vrai
    explication: "`x -> x.length()` devient `String::length`."
    phrase: "Quatre formes : statique, instance liée, instance libre, constructeur."
---

## Définition

Une **référence de méthode** (`Type::méthode`) est une **écriture courte d'une lambda** qui ne fait qu'**appeler une méthode existante**. Elle rend le code plus lisible.

## Analogie

Au lieu de dire « appelle Marc et dis-lui de venir », on dit simplement « Marc ».

## En Java

```java
import java.util.List;

class Demo {
    void exemple() {
        List<String> mots = List.of("a", "bb", "ccc");
        mots.forEach(System.out::println);                    // x -> System.out.println(x)
        mots.stream().map(String::length).forEach(n -> { });  // s -> s.length()
    }
}
```

## Pièges courants

- Forcer la forme quand la lambda fait autre chose qu'un appel : une lambda reste plus claire.
- Confondre `Type::methode` (sans parenthèses) avec un appel.

## À retenir

- Pas de parenthèses : on désigne, on n'appelle pas.
- Quatre formes : statique, instance liée, instance libre, constructeur.
