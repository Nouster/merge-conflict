---
mot: IDIOME
titre: Idiome
niveau: 1
voir_aussi: [PATRON, SOLUTION]
docs:
  - titre: Documentation Java – try-with-resources
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html
defis:
  - affirmation: "Un idiome se transpose tel quel d'un langage à l'autre."
    reponse: faux
    explication: "Il est propre à son langage ; c'est le patron qui se transpose."
    phrase: "Un idiome est propre à son langage."
  - affirmation: "try-with-resources est un idiome Java."
    reponse: vrai
    explication: "Il ferme les ressources tout seul."
    phrase: "try-with-resources est un idiome Java."
---

## Définition

Un **idiome** est une tournure **propre à un langage**, plus petite qu'un patron : la bonne façon habituelle d'écrire une chose. En Java : try-with-resources, `equals` et `hashCode` ensemble, `Optional` au lieu de `null`…

## Analogie

Une expression d'une langue : « il pleut des cordes » ne se traduit pas mot à mot.

## En Java

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

class Lecture {
    static String premiereLigne(String chemin) throws IOException {
        try (BufferedReader r = new BufferedReader(new FileReader(chemin))) {
            return r.readLine();
        }   // idiome Java : le fichier est fermé, même en cas d'erreur
    }
}
```

## Pièges courants

- Écrire du Java « à la manière » d'un autre langage, en ignorant ses idiomes.
- Confondre idiome et patron.

## À retenir

- Un idiome est propre à son langage.
- try-with-resources est un idiome Java.
