---
mot: BDD
titre: BDD (développement piloté par le comportement)
niveau: 3
voir_aussi: [TDD, CONTRAT, LINT]
docs:
  - titre: Martin Fowler – Given When Then
    url: https://martinfowler.com/bliki/GivenWhenThen.html
  - titre: Cucumber – Behaviour-Driven Development
    url: https://cucumber.io/docs/bdd/
defis:
  - affirmation: "Un bon scénario BDD décrit les clics à l'écran."
    reponse: faux
    explication: "Il décrit le comportement, avec les mots du métier."
    phrase: "Décrire les clics à l'écran plutôt que le comportement (« quand je clique sur le bouton bleu »)."
  - affirmation: "En BDD, un scénario décrit un seul comportement."
    reponse: vrai
    explication: "Pas plusieurs When et Then."
    phrase: "Un scénario = un comportement."
---

## Définition

Le **BDD** (*Behaviour-Driven Development*) prolonge le TDD : on décrit chaque comportement attendu avec les mots du métier, sous la forme **Given / When / Then** (étant donné… quand… alors…). Ces scénarios servent de spécification lisible par tous et de tests automatisés, par exemple avec Cucumber, ou simplement avec des tests JUnit bien nommés.

## Analogie

Une recette écrite pour un débutant : « étant donné un four à 180 °C, quand on enfourne le gâteau 30 minutes, alors il est doré ». Le cuisinier et le client lisent la même phrase.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class Compte {
    private int solde;
    Compte(int solde) { this.solde = solde; }
    void retirer(int montant) {
        if (montant > solde) throw new IllegalStateException("solde insuffisant");
        solde -= montant;
    }
    int solde() { return solde; }
}

class CompteTest {
    @Test
    @DisplayName("Étant donné 100 €, quand je retire 30 €, alors il reste 70 €")
    void retraitPossible() {
        // Given
        Compte compte = new Compte(100);
        // When
        compte.retirer(30);
        // Then
        assertEquals(70, compte.solde());
    }
}
```

## Pièges courants

- Écrire les scénarios seul, sans le métier : on perd l'intérêt principal.
- Décrire les clics à l'écran plutôt que le comportement (« quand je clique sur le bouton bleu »).
- Mettre plusieurs When et Then dans un même scénario.

## À retenir

- Given / When / Then.
- Les mots du métier, pas ceux de l'interface.
- Un scénario = un comportement.
