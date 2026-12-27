---
mot: RUNTIME
titre: Exceptions d'exécution et rétention runtime
niveau: 3
voir_aussi: [THROWS, ANNOTATION, CHECKED]
docs:
  - titre: Javadoc – RuntimeException
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/RuntimeException.html
defis:
  - affirmation: "Une annotation lue par un framework a besoin de la rétention `RUNTIME`."
    reponse: vrai
    explication: "La réflexion ne voit que celle-là."
    phrase: "Une annotation lue par un framework doit avoir la rétention `RUNTIME`."
  - affirmation: "Le compilateur impose d'attraper une `RuntimeException`."
    reponse: faux
    explication: "Elle n'est pas vérifiée."
    phrase: "Croire que le compilateur oblige à attraper une `RuntimeException`."
---

## Définition

Le **runtime désigne le moment où le programme s'exécute**, par opposition à la compilation. Les `RuntimeException` et les annotations lues par réflexion, comme `@Test`, relèvent de ce moment.

## Analogie

Une répétition lit le texte ; la représentation révèle les incidents qui n'arrivent que sur scène.

## En Java

```java
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;

@Retention(RetentionPolicy.RUNTIME) // visible par réflexion pendant l'exécution
@interface Lent {
}

class Depot {
    void retirer(int montant) {
        if (montant < 0) {
            throw new IllegalArgumentException("montant négatif"); // non vérifiée
        }
    }
}
```

## Pièges courants

- Oublier `@Retention(RetentionPolicy.RUNTIME)` : l'annotation maison reste invisible pour le moteur de test.
- Croire que le compilateur oblige à attraper une `RuntimeException`.

## À retenir

- Une `RuntimeException` n'a pas besoin de `throws`.
- Une annotation lue par un framework doit avoir la rétention `RUNTIME`.
