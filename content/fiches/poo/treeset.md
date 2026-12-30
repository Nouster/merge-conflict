---
mot: TREESET
titre: "TreeSet"
niveau: 2
voir_aussi: [SET, HASHSET]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Un `TreeSet` rend les éléments triés."
    reponse: vrai
    explication: "L'ordre est maintenu."
    phrase: "Trié et sans doublons."
  - affirmation: "Un `TreeSet` accepte les doublons."
    reponse: faux
    explication: "C'est un ensemble."
    phrase: "Y mettre des objets sans ordre défini."
---

## Définition

`TreeSet` est un **ensemble trié** : sans doublons et toujours dans l'ordre.

## Analogie

Un classeur qu'on garde rangé à chaque ajout.

## En Java

```java
class Exemple {
  void exemple() {
    var s = new java.util.TreeSet<>(java.util.List.of(3, 1, 2)); // [1, 2, 3]
  }
}
```

## Pièges courants

- Y mettre des objets sans ordre défini.
- L'utiliser quand l'ordre ne sert à rien.

## À retenir

- Trié et sans doublons.
- `HashSet` est plus rapide.
