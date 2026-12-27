---
mot: REDUCE
titre: "Réduction d'un flux"
niveau: 2
voir_aussi: [STREAM, FILTER]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`reduce` avec valeur de départ renvoie directement le résultat."
    reponse: vrai
    explication: "Sans valeur de départ, on reçoit un `Optional`."
    phrase: "Une valeur à la fin."
  - affirmation: "`reduce` modifie la collection source."
    reponse: faux
    explication: "Le flux ne touche pas la source."
    phrase: "Oublier la valeur de départ puis traiter un `int` au lieu d'un `Optional`."
---

## Définition

`reduce` **combine tous les éléments** d'un flux en une seule valeur.

## Analogie

Additionner les tickets de caisse l'un après l'autre.

## En Java

```java
class Exemple {
  void exemple() {
    int total = java.util.stream.Stream.of(1, 2, 3)
        .reduce(0, Integer::sum); // 6
  }
}
```

## Pièges courants

- Oublier la valeur de départ puis traiter un `int` au lieu d'un `Optional`.
- Utiliser une opération non associative en parallèle.

## À retenir

- Une valeur à la fin.
- La valeur de départ est neutre.
