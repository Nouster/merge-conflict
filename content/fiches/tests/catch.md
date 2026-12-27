---
mot: CATCH
titre: "Bloc catch"
niveau: 1
voir_aussi: [TRY, ERROR, THROWS, FAIL]
docs:
  - titre: "Java Tutorials – Exceptions"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/
defis:
  - affirmation: "`catch` traite l'exception levée dans son `try`."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "`catch` traite l'exception levée dans le `try`."
  - affirmation: "Un bloc `catch` vide signale clairement l'erreur."
    reponse: faux
    explication: "Il la fait disparaître."
    phrase: "Laisser un bloc `catch` vide : l'erreur disparaît sans trace."
---

## Définition

Le bloc `catch` **reçoit une exception** levée dans le bloc `try` qui le précède. Il permet de réagir à l'erreur au lieu de laisser le programme s'interrompre.

## Analogie

Le filet sous le trapéziste : il n'agit qu'en cas de chute.

## En Java

```java
class Lecture {
    static int lire(String texte) {
        try {
            return Integer.parseInt(texte);
        } catch (NumberFormatException e) { // on intercepte l'erreur
            return 0;
        }
    }
}
```

## Pièges courants

- Laisser un bloc `catch` vide : l'erreur disparaît sans trace.
- Attraper `Exception` partout, au risque de masquer un vrai bug.

## À retenir

- `catch` traite l'exception levée dans le `try`.
- Dans un test JUnit, on préfère `assertThrows` à un `try`/`catch` écrit à la main.
