---
mot: ANYMATCH
titre: "anyMatch"
niveau: 3
voir_aussi: [STREAM, FILTER]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`anyMatch` peut s'arrêter avant la fin."
    reponse: vrai
    explication: "C'est un court-circuit."
    phrase: "Court-circuit au premier trouvé."
  - affirmation: "`anyMatch` d'un flux vide vaut `true`."
    reponse: faux
    explication: "Il vaut `false`."
    phrase: "Utiliser `filter().count() > 0`, qui lit tout."
---

## Définition

`anyMatch` **répond vrai si au moins un élément** vérifie le test.

## Analogie

Trouver une seule pomme pourrie suffit.

## En Java

```java
class Exemple {
  void exemple() {
    boolean b = java.util.stream.Stream.of(1, 2).anyMatch(i -> i > 1);
  }
}
```

## Pièges courants

- Utiliser `filter().count() > 0`, qui lit tout.
- Attendre `true` sur un flux vide.

## À retenir

- Court-circuit au premier trouvé.
- Flux vide : `false`.
