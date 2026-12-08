---
mot: REFACTORING
titre: Refactoring
niveau: 3
voir_aussi: [MUTATION, LINT, SONAR]
docs:
  - titre: Refactoring.com – Martin Fowler
    url: https://refactoring.com/
  - titre: Martin Fowler – Test Driven Development
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "Les tests restent au vert avant, pendant et après un refactoring."
    reponse: vrai
    explication: "Le comportement ne change pas."
    phrase: "Tests au vert avant, pendant et après."
  - affirmation: "On peut mélanger refactoring et nouvelle fonctionnalité dans le même commit."
    reponse: faux
    explication: "Des petits pas, chacun dans son commit."
    phrase: "Mélanger refactoring et nouvelle fonctionnalité dans le même commit."
---

## Définition

Le **refactoring** (réusinage) améliore la structure du code **sans changer ce qu'il fait** : renommer, extraire une méthode, supprimer une duplication. C'est la troisième étape du cycle TDD (rouge, vert, **refactor**) : les tests au vert garantissent que le comportement est resté le même.

## Analogie

Ranger un atelier : les outils changent de place et l'espace devient plus clair, mais on peut toujours fabriquer exactement les mêmes objets.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

// Avant : calcul et règles mélangés, nombres magiques
// static double prix(int q, double pu) { return q > 10 ? q * pu * 0.9 : q * pu; }

class Tarif {
    private static final int SEUIL_REMISE = 10;
    private static final double TAUX_REMISE = 0.9;

    // Après : mêmes résultats, intentions explicites (Extract Method, constantes nommées)
    static double prix(int quantite, double prixUnitaire) {
        double brut = quantite * prixUnitaire;
        return remiseQuantite(quantite) ? brut * TAUX_REMISE : brut;
    }

    private static boolean remiseQuantite(int quantite) {
        return quantite > SEUIL_REMISE;
    }
}

class TarifTest {
    // Les mêmes tests avant et après : ils protègent le refactoring
    @Test void sansRemise() { assertEquals(50.0, Tarif.prix(10, 5.0), 1e-9); }
    @Test void avecRemise() { assertEquals(49.5, Tarif.prix(11, 5.0), 1e-9); }
}
```

## Pièges courants

- Refactorer sans tests : on ne sait pas si le comportement a changé.
- Mélanger refactoring et nouvelle fonctionnalité dans le même commit.
- Faire un énorme refactoring d'un coup au lieu de petits pas vérifiés.

## À retenir

- Même comportement, meilleure structure.
- Tests au vert avant, pendant et après.
- Des petits pas, chacun dans son commit.
