---
mot: FAIL
titre: fail()
niveau: 1
voir_aussi: [ECHEC, ASSERTION, JUNIT]
docs:
  - titre: JUnit 5 User Guide – Assertions
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Pour tester une exception, `assertThrows` vaut mieux que `try … fail() … catch`."
    reponse: vrai
    explication: "Plus court et plus clair."
    phrase: "Utiliser `try { … ; fail(); } catch` pour tester une exception : `assertThrows` fait mieux."
  - affirmation: "`fail()` sans message suffit à expliquer l'échec."
    reponse: faux
    explication: "Toujours un message qui explique pourquoi."
    phrase: "Toujours un message qui explique pourquoi."
---

## Définition

`fail()` fait **échouer le test immédiatement**, avec un message. On s'en sert pour marquer un chemin qui ne devrait jamais être atteint, ou comme rappel dans un test pas encore écrit. Pour vérifier qu'une exception est levée, `assertThrows` est plus lisible.

## Analogie

Le panneau « Vous n'auriez jamais dû arriver ici » au bout d'une voie sans issue : si on le voit, quelque chose s'est mal passé avant.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.fail;

import org.junit.jupiter.api.Test;

enum Feu { ROUGE, ORANGE, VERT }

class Carrefour {
    static String consigne(Feu feu) {
        return switch (feu) {
            case ROUGE -> "stop";
            case ORANGE -> "ralentir";
            case VERT -> "passer";
        };
    }
}

class CarrefourTest {
    @Test
    void chaqueFeuAUneConsigne() {
        for (Feu feu : Feu.values()) {
            String c = Carrefour.consigne(feu);
            if (c == null || c.isBlank()) fail("pas de consigne pour " + feu);
        }
        assertEquals("stop", Carrefour.consigne(Feu.ROUGE));
    }
}
```

## Pièges courants

- Utiliser `try { … ; fail(); } catch` pour tester une exception : `assertThrows` fait mieux.
- Laisser un `fail("à écrire")` dans la branche principale : la CI reste rouge.
- Appeler `fail()` sans message : l'échec n'explique rien.

## À retenir

- `fail(message)` : échec immédiat.
- Pour les exceptions : `assertThrows`.
- Toujours un message qui explique pourquoi.
