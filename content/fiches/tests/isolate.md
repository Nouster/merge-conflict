---
mot: ISOLATE
titre: Isoler
niveau: 2
voir_aussi: [MOCK, STUB, ISOLATION, DEBUG]
docs:
  - titre: Martin Fowler – Unit Test
    url: https://martinfowler.com/bliki/UnitTest.html
defis:
  - affirmation: "Quand le code est isolé, un échec désigne un seul coupable."
    reponse: vrai
    explication: "Les dépendances ne peuvent plus fausser le verdict."
    phrase: "Un échec doit désigner un seul coupable."
  - affirmation: "Les intégrations réelles n'ont plus besoin d'être testées."
    reponse: faux
    explication: "Elles demandent leurs propres tests."
    phrase: "Les vraies intégrations se testent à part."
---

## Définition

Isoler, c'est **retirer tout ce qui peut fausser le verdict** en dehors du code visé : base, réseau, horloge, autres tests. On remplace alors ces dépendances par des doublures.

## Analogie

Pour trouver l'ampoule grillée d'une guirlande, on les teste une par une sur une pile.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

interface Taux {
    int pourcent();
}

class TaxeTest {
    @Test
    void ajouteLaTaxe() {
        Taux fixe = () -> 20; // remplace le service distant
        assertEquals(120, 100 + 100 * fixe.pourcent() / 100);
    }
}
```

## Pièges courants

- Tout remplacer, au point de ne plus tester que les doublures.
- Laisser un état statique passer d'un test à l'autre.

## À retenir

- Un échec doit désigner un seul coupable.
- Les vraies intégrations se testent à part.
