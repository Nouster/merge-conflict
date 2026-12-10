---
mot: QUARANTAINE
titre: Quarantaine de tests
niveau: 3
voir_aussi: [FLAKY, DISABLED, RETRY]
docs:
  - titre: Martin Fowler – Eradicating Non-Determinism in Tests
    url: https://martinfowler.com/articles/nonDeterminism.html
defis:
  - affirmation: "Un test en quarantaine peut y rester indéfiniment."
    reponse: faux
    explication: "Sans ticket ni date de sortie, il est vite oublié."
    phrase: "Un test en quarantaine a un ticket et une date de sortie."
  - affirmation: "La quarantaine évite qu'un test instable bloque toute l'équipe."
    reponse: vrai
    explication: "Il continue de tourner à part."
    phrase: "La quarantaine évite qu'un test instable bloque l'équipe."
---

## Définition

La **quarantaine** met un test instable **à l'écart** de la suite principale : il tourne encore, à part, sans bloquer la CI, le temps qu'on le **répare**. Martin Fowler la conseille, avec une **limite** sur le nombre de tests qu'on y place.

## Analogie

Mettre un animal malade à l'écart du troupeau, le temps de le soigner.

## En Java

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class PaiementTest {
    @Test
    @Tag("quarantaine")   // exclu de la suite principale, ticket #128 pour le réparer
    void paiementAsynchrone() {
        // …
    }
}
```

## Pièges courants

- Laisser la quarantaine devenir un cimetière de tests oubliés.
- Y mettre un test qui révèle un vrai bug de l'application.

## À retenir

- La quarantaine évite qu'un test instable bloque l'équipe.
- Un test en quarantaine a un ticket et une date de sortie.
