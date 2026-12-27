---
mot: INTEGER
titre: "Integer"
niveau: 2
voir_aussi: [INT, UNBOXING]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "Une `List<Integer>` contient des objets."
    reponse: vrai
    explication: "Les primitifs n'y entrent pas tels quels."
    phrase: "Les collections exigent des objets."
  - affirmation: "`Integer` ne peut jamais valoir `null`."
    reponse: faux
    explication: "C'est un objet, il peut l'être."
    phrase: "Comparer deux `Integer` avec `==`."
---

## Définition

`Integer` est la **classe enveloppe de `int`** : un entier sous forme d'objet.

## Analogie

Un nombre mis dans une boîte pour le ranger avec les objets.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.List<Integer> notes = java.util.List.of(1, 2);
    int n = Integer.parseInt("42");
  }
}
```

## Pièges courants

- Comparer deux `Integer` avec `==`.
- Déballer un `Integer` qui vaut `null`.

## À retenir

- Les collections exigent des objets.
- `equals` compare les valeurs.
