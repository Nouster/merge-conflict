---
mot: HASARD
titre: Hasard non maîtrisé
niveau: 3
voir_aussi: [GRAINE, ALEATOIRE, FLAKY]
docs:
  - titre: Martin Fowler – Eradicating Non-Determinism in Tests
    url: https://martinfowler.com/articles/nonDeterminism.html
defis:
  - affirmation: "`Math.random()` dans le code testé ne pose pas de problème."
    reponse: faux
    explication: "Le résultat change d'une exécution à l'autre."
    phrase: "Le hasard non maîtrisé rend un test imprévisible."
  - affirmation: "On injecte le générateur aléatoire pour le contrôler en test."
    reponse: vrai
    explication: "Avec une graine fixe."
    phrase: "On injecte le générateur aléatoire pour le contrôler en test."
---

## Définition

Le **hasard non maîtrisé** (`Math.random()`, `UUID.randomUUID()`) rend un test **imprévisible** : il passe ou échoue selon le tirage. On **injecte** le générateur pour le maîtriser en test, avec une graine fixe.

## Analogie

Un jeu de société avec un dé truqué pour la démonstration : on sait ce qui va sortir.

## En Java

```java
import java.util.Random;

class Tirage {
    private final Random hasard;
    Tirage(Random hasard) { this.hasard = hasard; }   // injecté : en test, new Random(42)

    String gagnant(String... joueurs) {
        return joueurs[hasard.nextInt(joueurs.length)];
    }
}
```

## Pièges courants

- Appeler `Math.random()` directement dans du code à tester.
- Fixer la graine dans le code de production.

## À retenir

- Le hasard non maîtrisé rend un test imprévisible.
- On injecte le générateur aléatoire pour le contrôler en test.
