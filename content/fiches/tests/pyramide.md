---
mot: PYRAMIDE
titre: Pyramide des tests
niveau: 3
voir_aussi: [INTEGRATION, CHARGE, CONTRAT]
docs:
  - titre: Martin Fowler – Test Pyramid
    url: https://martinfowler.com/bliki/TestPyramid.html
  - titre: Ham Vocke – The Practical Test Pyramid
    url: https://martinfowler.com/articles/practical-test-pyramid.html
defis:
  - affirmation: "N'avoir que des tests unitaires respecte la pyramide."
    reponse: faux
    explication: "Les branchements entre composants ne sont jamais vérifiés."
    phrase: "N'avoir que des tests unitaires : les branchements entre composants ne sont jamais vérifiés."
  - affirmation: "Chaque règle se teste au niveau le plus bas possible."
    reponse: vrai
    explication: "C'est le moins cher."
    phrase: "Chaque règle testée au niveau le plus bas possible."
---

## Définition

La **pyramide des tests** décrit une bonne répartition : **beaucoup de tests unitaires** à la base (rapides, précis), **moins de tests d'intégration** au milieu, et **peu de tests de bout en bout** au sommet (lents, fragiles, mais proches de l'utilisateur). Plus on monte, plus chaque test coûte cher à écrire, à lancer et à maintenir.

## Analogie

Le contrôle d'une voiture en usine : des milliers de pièces testées une à une, quelques sous-ensembles testés ensemble (moteur, freins), puis un seul essai sur route à la fin.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

class Tva {
    static int ttc(int ht) { return ht * 120 / 100; }
}

// Base de la pyramide : nombreux, millisecondes, aucun accès extérieur
class TvaTest {
    @Test void calculeLaTva() { assertEquals(120, Tva.ttc(100)); }
    @Test void arrondiInferieur() { assertEquals(1, Tva.ttc(1)); }
}

// Milieu : moins nombreux, étiquetés pour pouvoir les lancer à part
@Tag("integration")
class CommandeIntegrationTest {
    @Test void calculeUneCommandeComplete() {
        assertEquals(240, Tva.ttc(100) + Tva.ttc(100));
    }
}
```

## Pièges courants

- La pyramide inversée (« cornet de glace ») : surtout des tests de bout en bout, lents et instables.
- Tester la même règle à tous les étages : on paie trois fois pour la même information.
- N'avoir que des tests unitaires : les branchements entre composants ne sont jamais vérifiés.

## À retenir

- Beaucoup d'unitaires, moins d'intégration, peu de bout en bout.
- Chaque règle testée au niveau le plus bas possible.
- `@Tag` permet de lancer chaque étage séparément.
