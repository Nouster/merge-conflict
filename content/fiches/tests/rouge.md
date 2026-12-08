---
mot: ROUGE
titre: Rouge (TDD)
niveau: 1
voir_aussi: [VERT, ECHEC, ASSERTION]
docs:
  - titre: Martin Fowler – Test Driven Development
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "Un test qu'on n'a jamais vu rouge ne prouve pas qu'il peut échouer."
    reponse: vrai
    explication: "D'où le rouge d'abord."
    phrase: "Écrire le test après le code et ne jamais le voir rouge : on ignore s'il peut échouer."
  - affirmation: "Un test rouge à cause d'une erreur de compilation vérifie déjà quelque chose."
    reponse: faux
    explication: "Il ne teste encore rien."
    phrase: "Écrire un test rouge à cause d'une erreur de compilation ou de syntaxe, et croire qu'il vérifie quelque chose."
---

## Définition

En **TDD**, la première étape est d'écrire un test qui **échoue** : il est **rouge**. Ce rouge est voulu : il prouve que le test détecte bien l'absence de la fonctionnalité. Un test qui passe dès sa création ne prouve rien.

## Analogie

Allumer une alarme avant de partir en vacances pour vérifier qu'elle sonne : si elle ne sonne pas quand elle devrait, elle ne protège rien.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Convertisseur {
    static double enCelsius(double fahrenheit) {
        return 0; // pas encore écrit : le test ci-dessous est rouge
    }
}

class ConvertisseurTest {
    @Test
    void convertitLePointDEbullition() {
        assertEquals(100.0, Convertisseur.enCelsius(212.0), 1e-9);
        // Rouge : expected: <100.0> but was: <0.0>
    }
}
```

## Pièges courants

- Écrire le test après le code et ne jamais le voir rouge : on ignore s'il peut échouer.
- Écrire un test rouge à cause d'une erreur de compilation ou de syntaxe, et croire qu'il vérifie quelque chose.
- Écrire plusieurs tests rouges d'un coup : on perd le rythme du cycle.

## À retenir

- Rouge d'abord : le test doit pouvoir échouer.
- Un seul test rouge à la fois.
- Rouge, vert, refactor.
