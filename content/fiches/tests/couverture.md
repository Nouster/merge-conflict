---
mot: COUVERTURE
titre: Couverture de code
niveau: 2
voir_aussi: [REGRESSION, TDD, FIXTURE]
docs:
  - titre: JaCoCo – Java Code Coverage Library
    url: https://www.jacoco.org/jacoco/
  - titre: Martin Fowler – Test Coverage
    url: https://martinfowler.com/bliki/TestCoverage.html
defis:
  - affirmation: "Une ligne couverte par un test est une ligne vérifiée."
    reponse: faux
    explication: "Un test sans assertion couvre sans rien prouver."
    phrase: "Croire qu'une ligne couverte est vérifiée : un test sans assertion couvre sans rien prouver."
  - affirmation: "La couverture des branches révèle plus que celle des lignes."
    reponse: vrai
    explication: "Un `if` peut être couvert d'un seul côté."
    phrase: "Regarder les branches, pas seulement les lignes."
---

## Définition

La **couverture de code** mesure la part du code exécutée pendant les tests : lignes, branches (chaque côté d'un `if`), méthodes. En Java, l'outil de référence est **JaCoCo**. C'est un bon indicateur de ce qui **n'est pas** testé, mais un mauvais objectif en soi : du code couvert n'est pas forcément vérifié.

## Analogie

Un plan de ville avec les rues déjà parcourues en surligné : on voit d'un coup d'œil les quartiers jamais visités, mais avoir parcouru une rue ne veut pas dire l'avoir bien regardée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Remise {
    static int appliquer(int prix, boolean fidele) {
        if (fidele) {
            return prix * 90 / 100;
        }
        return prix; // branche non couverte si on ne teste que les clients fidèles
    }
}

class RemiseTest {
    @Test void clientFidele() { assertEquals(90, Remise.appliquer(100, true)); }
    @Test void clientNormal() { assertEquals(100, Remise.appliquer(100, false)); } // couvre l'autre branche
}
```

## Pièges courants

- Viser 100 % à tout prix : on finit par tester des getters sans intérêt.
- Croire qu'une ligne couverte est vérifiée : un test sans assertion couvre sans rien prouver.
- Ignorer la couverture des branches, plus révélatrice que celle des lignes.

## À retenir

- Elle montre surtout ce qui n'est pas testé.
- Regarder les branches, pas seulement les lignes.
- La compléter par le test de mutation pour juger la qualité des assertions.
