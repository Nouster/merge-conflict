---
mot: FILTER
titre: "Filtrer un flux"
niveau: 2
voir_aussi: [STREAM, REDUCE]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`filter` ne change pas la liste d'origine."
    reponse: vrai
    explication: "Il produit un nouveau flux."
    phrase: "Étape intermédiaire et paresseuse."
  - affirmation: "`filter` s'exécute dès son écriture."
    reponse: faux
    explication: "Il attend une opération terminale."
    phrase: "Attendre que `filter` s'exécute sans opération terminale."
---

## Définition

`filter` **garde les éléments qui vérifient une condition** et écarte les autres.

## Analogie

Une passoire.

## En Java

```java
class Exemple {
  void exemple() {
    var pairs = java.util.stream.Stream.of(1, 2, 3, 4)
        .filter(n -> n % 2 == 0).toList(); // [2, 4]
  }
}
```

## Pièges courants

- Attendre que `filter` s'exécute sans opération terminale.
- Mettre un effet de bord dans le prédicat.

## À retenir

- Étape intermédiaire et paresseuse.
- La source n'est pas modifiée.
