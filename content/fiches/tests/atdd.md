---
mot: ATDD
titre: ATDD
niveau: 2
voir_aussi: [TDD, BDD, GHERKIN]
docs:
  - titre: Wikipédia – Acceptance test-driven development
    url: https://en.wikipedia.org/wiki/Acceptance_test%E2%80%93driven_development
defis:
  - affirmation: "L'ATDD remplace les tests unitaires."
    reponse: faux
    explication: "Il les entoure : un test d'acceptation dehors, des tests unitaires dedans."
    phrase: "Un test d'acceptation dehors, des tests unitaires dedans : la double boucle."
  - affirmation: "En ATDD, le test d'acceptation est écrit avec le client ou le responsable produit."
    reponse: vrai
    explication: "Il décrit le besoin."
    phrase: "En ATDD, le test d'acceptation est écrit avec le client."
---

## Définition

L'**ATDD** (développement piloté par les tests d'acceptation) commence par un **test d'acceptation** écrit **avec le client** : il décrit le besoin vu de l'extérieur. On fait ensuite du TDD classique jusqu'à ce que ce test passe : c'est la **double boucle**.

## Analogie

Le client dessine le plan de la maison ; les artisans vérifient chaque mur au fur et à mesure.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class LivraisonAcceptationTest {
    @Test
    void livraisonGratuiteDes50Euros() {   // écrit avec le responsable produit
        Panier p = new Panier();
        p.ajouter(60);
        assertEquals(0, p.fraisDeLivraison());
    }
}
class Panier { int total; void ajouter(int e) { total += e; } int fraisDeLivraison() { return total >= 50 ? 0 : 5; } }
```

## Pièges courants

- Écrire les tests d'acceptation seul, sans le client.
- Croire que l'ATDD dispense des tests unitaires.

## À retenir

- En ATDD, le test d'acceptation est écrit avec le client.
- Un test d'acceptation dehors, des tests unitaires dedans : la double boucle.
