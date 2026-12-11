---
mot: UNITAIRE
titre: Test unitaire
niveau: 1
voir_aussi: [JUNIT, ASSERTION, DEBUG]
docs:
  - titre: JUnit 5 User Guide
    url: https://docs.junit.org/5.13.0/user-guide/
  - titre: Martin Fowler – Unit Test
    url: https://martinfowler.com/bliki/UnitTest.html
defis:
  - affirmation: "Un test unitaire qui touche une vraie base devient lent et fragile."
    reponse: vrai
    explication: "Il doit rester isolé."
    phrase: "Toucher une vraie base ou le réseau : le test devient lent et fragile."
  - affirmation: "Un test unitaire doit vérifier les détails internes plutôt que le comportement visible."
    reponse: faux
    explication: "Le moindre refactoring casserait les tests."
    phrase: "Tester les détails internes au lieu du comportement visible : le moindre refactoring casse les tests."
---

## Définition

Un **test unitaire** vérifie une petite unité de code (une méthode, une classe) **isolée** du reste : pas de base de données, pas de réseau, pas de fichier. Il est rapide (quelques millisecondes), donc on en écrit beaucoup et on les relance à chaque modification.

## Analogie

Tester chaque pièce d'un meuble en kit avant de l'assembler : une vis, une planche, une charnière. Si une pièce est défectueuse, on le sait tout de suite.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class Annee {
    static boolean bissextile(int annee) {
        return (annee % 4 == 0 && annee % 100 != 0) || annee % 400 == 0;
    }
}

class AnneeTest {
    @Test void divisiblePar4() { assertTrue(Annee.bissextile(2024)); }
    @Test void siecleNonBissextile() { assertFalse(Annee.bissextile(1900)); }
    @Test void divisiblePar400() { assertTrue(Annee.bissextile(2000)); }
}
```

## Pièges courants

- Tester plusieurs choses dans un seul test : quand il échoue, on ne sait pas laquelle.
- Toucher une vraie base ou le réseau : le test devient lent et fragile.
- Tester les détails internes au lieu du comportement visible : le moindre refactoring casse les tests.

## À retenir

- Petit, rapide, isolé.
- Un test = un comportement.
- On les lance à chaque modification.
