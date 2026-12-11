---
mot: ARRANGE
titre: Arrange (motif AAA)
niveau: 1
voir_aussi: [ACT, ASSERTION, BEFOREEACH]
docs:
  - titre: Microsoft – Bonnes pratiques des tests unitaires (AAA)
    url: https://learn.microsoft.com/fr-fr/dotnet/core/testing/unit-testing-best-practices
defis:
  - affirmation: "La préparation d'un test peut contenir plusieurs appels à la méthode testée."
    reponse: faux
    explication: "Elle prépare seulement ; l'appel testé vient après."
    phrase: "Mélanger préparation et vérifications : on ne sait plus ce qui est testé."
  - affirmation: "Quand la préparation se répète d'un test à l'autre, on la déplace dans `@BeforeEach`."
    reponse: vrai
    explication: "Chaque test reste court."
    phrase: "Une préparation qui se répète va dans `@BeforeEach`."
---

## Définition

**Arrange** est la première étape du motif **AAA** (Arrange, Act, Assert) : on **prépare** les objets et les données dont le test a besoin. Rien n'est encore vérifié.

## Analogie

Mettre la table avant le repas : on ne mange pas encore.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PanierTest {
    @Test
    void totalDeDeuxArticles() {
        Panier panier = new Panier();            // Arrange : on prépare
        panier.ajouter(3);
        panier.ajouter(4);
        assertEquals(7, panier.total());         // Act + Assert
    }
}
class Panier {
    private int total;
    void ajouter(int prix) { total += prix; }
    int total() { return total; }
}
```

## Pièges courants

- Mélanger préparation et vérifications : on ne sait plus ce qui est testé.
- Laisser grossir la préparation : c'est souvent le signe d'une classe trop dépendante.

## À retenir

- Arrange prépare les objets et les données, sans rien vérifier.
- Une préparation qui se répète va dans `@BeforeEach`.
