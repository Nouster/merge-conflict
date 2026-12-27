---
mot: GROUPING
titre: "groupingBy"
niveau: 3
voir_aussi: [STREAM, MAP]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "Le résultat associe chaque clé à une liste."
    reponse: vrai
    explication: "C'est le comportement par défaut."
    phrase: "Une `Map` en sortie."
  - affirmation: "`groupingBy` trie le flux sur place."
    reponse: faux
    explication: "Il crée une table."
    phrase: "Ignorer que la clé ne doit pas être `null`."
---

## Définition

`groupingBy` **range les éléments d'un flux en paquets** selon une clé.

## Analogie

Trier le courrier par ville.

## En Java

```java
class Exemple {
  void exemple() {
    var m = java.util.stream.Stream.of("a", "bb")
        .collect(java.util.stream.Collectors.groupingBy(String::length));
  }
}
```

## Pièges courants

- Ignorer que la clé ne doit pas être `null`.
- Regrouper puis recompter à la main.

## À retenir

- Une `Map` en sortie.
- `counting` peut l'accompagner.
