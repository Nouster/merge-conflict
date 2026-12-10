---
mot: SLEEP
titre: Thread.sleep dans un test
niveau: 3
voir_aussi: [ATTENTE, FLAKY, RAPIDE]
docs:
  - titre: Documentation Java – Thread.sleep
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html#sleep(long)
defis:
  - affirmation: "Augmenter le `sleep` règle un test instable."
    reponse: faux
    explication: "Il passe plus souvent, mais reste instable et devient plus lent."
    phrase: "Augmenter le `sleep` ne règle pas un test instable."
  - affirmation: "Un `Thread.sleep` dans un test est souvent le signe d'une attente mal faite."
    reponse: vrai
    explication: "On attend une durée au lieu d'une condition."
    phrase: "Un `sleep` dans un test signale souvent une attente mal faite."
---

## Définition

`Thread.sleep(2000)` met le test en **pause fixe**. C'est une source classique de tests **instables** (la pause est parfois trop courte) et **lents** (elle est souvent trop longue). On la remplace par une **attente explicite** sur une condition.

## Analogie

Mettre un minuteur de 10 minutes pour des pâtes, sans jamais les goûter.

## En Java

```java
import org.junit.jupiter.api.Test;

class EnvoiTest {
    @Test
    void mailEnvoye() throws InterruptedException {
        Thread.sleep(2000);   // ✗ pause fixe : à remplacer par une attente sur une condition
        // assertTrue(boite.contient("Bienvenue"));
    }
}
```

## Pièges courants

- Allonger le `sleep` à chaque échec : la suite ralentit sans devenir fiable.
- Mettre un `sleep` « au cas où » dans un test qui n'attend rien.

## À retenir

- Augmenter le `sleep` ne règle pas un test instable.
- Un `sleep` dans un test signale souvent une attente mal faite.
