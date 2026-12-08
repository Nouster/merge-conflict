---
mot: VERT
titre: Vert (TDD)
niveau: 1
voir_aussi: [ROUGE, ASSERTION, ATTENDU]
docs:
  - titre: Martin Fowler – Test Driven Development
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "Pour passer au vert, on peut modifier le test."
    reponse: faux
    explication: "On corrige le code, jamais le test pour le faire passer."
    phrase: "Ne jamais changer le test pour le faire passer."
  - affirmation: "Après le vert vient le refactoring."
    reponse: vrai
    explication: "Sinon, le code se dégrade."
    phrase: "Après le vert vient le refactoring."
---

## Définition

Deuxième étape du TDD : écrire **le code le plus simple** qui fait passer le test au **vert**. Pas d'optimisation ni de généralisation à ce stade : on les fera au refactoring, protégé par le test.

## Analogie

Réparer une fuite avec une rustine pour arrêter l'eau tout de suite. La belle réparation viendra ensuite, maintenant que la pièce est au sec.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Convertisseur {
    static double enCelsius(double fahrenheit) {
        return (fahrenheit - 32) * 5 / 9; // juste assez pour passer au vert
    }
}

class ConvertisseurTest {
    @Test
    void convertitLePointDEbullition() {
        assertEquals(100.0, Convertisseur.enCelsius(212.0), 1e-9);
    }

    @Test
    void convertitLePointDeCongelation() {
        assertEquals(0.0, Convertisseur.enCelsius(32.0), 1e-9);
    }
}
```

## Pièges courants

- Écrire beaucoup plus de code que nécessaire pour passer au vert.
- Modifier le test pour qu'il passe au lieu de corriger le code.
- S'arrêter au vert sans faire le refactoring.

## À retenir

- Vert = le test passe, avec le code le plus simple.
- Ne jamais changer le test pour le faire passer.
- Après le vert vient le refactoring.
