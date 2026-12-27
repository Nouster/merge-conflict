---
mot: PEEK
titre: "Peek"
niveau: 3
voir_aussi: [STREAM, DEBUG, LOG, PRINT]
docs:
  - titre: "Javadoc – Stream"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html
defis:
  - affirmation: "Sur une file vide, `peek` renvoie `null`."
    reponse: vrai
    explication: "Aucune exception n'est levée."
    phrase: "`Queue.peek` renvoie `null` si la file est vide."
  - affirmation: "Un flux sans opération terminale affiche quand même les éléments."
    reponse: faux
    explication: "Les flux sont paresseux."
    phrase: "Oublier l'opération terminale : sans elle, rien ne s'affiche."
---

## Définition

**peek** permet de **regarder un élément sans le consommer ni le modifier**. Sur un flux Java c'est un outil de débogage, sur une file il lit la tête sans la retirer.

## Analogie

Entrouvrir le couvercle d'une casserole : on regarde, le plat reste en place.

## En Java

```java
import java.util.List;
import java.util.stream.Stream;

class Trace {
    List<Integer> doubles() {
        return Stream.of(1, 2, 3)
                .map(n -> n * 2)
                .peek(n -> System.out.println("vu " + n)) // observe sans modifier
                .toList();
    }
}
```

## Pièges courants

- Mettre une logique métier dans `peek` alors que l'appel peut être sauté.
- Oublier l'opération terminale : sans elle, rien ne s'affiche.

## À retenir

- `Stream.peek` sert surtout à déboguer.
- `Queue.peek` renvoie `null` si la file est vide.
