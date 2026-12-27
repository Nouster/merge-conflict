---
mot: STRING
titre: Chaîne de caractères
niveau: 2
voir_aussi: [CONTAINS, SPLIT, SAME, EMPTY]
docs:
  - titre: Java – String
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html
defis:
  - affirmation: "Chaque transformation d'une String renvoie une nouvelle chaîne."
    reponse: vrai
    explication: "L'originale est immuable."
    phrase: "Chaque transformation d'une String renvoie une nouvelle chaîne."
  - affirmation: "L'opérateur `==` compare le contenu de deux chaînes."
    reponse: faux
    explication: "Il compare les références."
    phrase: "Comparer deux chaînes avec `==` : on compare les références."
---

## Définition

Une **String** est une **chaîne de caractères immuable** en Java. Toute transformation crée une nouvelle chaîne, et l'on compare le contenu avec `equals`, pas avec `==`.

## Analogie

Un texte gravé : pour le changer, on grave une nouvelle plaque.

## En Java

```java
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class TexteTest {
    @Test void compareLeContenu() {
        String nom = "ada";
        nom.toUpperCase();                    // résultat ignoré : nom est inchangé
        Assertions.assertEquals("ada", nom);
        Assertions.assertEquals("ADA", nom.toUpperCase());
    }
}
```

## Pièges courants

- Comparer deux chaînes avec `==` : on compare les références.
- Ignorer le résultat d'une transformation et croire la chaîne modifiée.

## À retenir

- Chaque transformation d'une String renvoie une nouvelle chaîne.
- Comparer avec `equals` ou `assertEquals`.
