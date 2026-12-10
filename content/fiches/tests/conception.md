---
mot: CONCEPTION
titre: Conception guidée par les tests
niveau: 2
voir_aussi: [TDD, MOCK, REFACTORING]
docs:
  - titre: Martin Fowler – Test Driven Development
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "Un test difficile à écrire montre que le test est mal fait."
    reponse: faux
    explication: "Il montre souvent une classe mal découpée."
    phrase: "Un test difficile à écrire signale souvent une classe mal découpée."
  - affirmation: "Écrire le test d'abord oblige à penser à la façon d'utiliser la classe."
    reponse: vrai
    explication: "On écrit l'appel avant l'implémentation."
    phrase: "Écrire le test d'abord oblige à penser à l'usage de la classe."
---

## Définition

Le TDD est aussi un outil de **conception** : écrire le test d'abord oblige à **utiliser** la classe avant qu'elle existe. Un test **difficile** à écrire signale une classe qui fait trop de choses ou dépend de trop d'objets.

## Analogie

Écrire le mode d'emploi avant de fabriquer l'appareil : on voit vite si les boutons sont mal placés.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class ConvertisseurTest {
    @Test
    void euroVersDollar() {
        // On écrit d'abord l'appel qu'on aimerait avoir : il dicte la forme de la classe.
        Convertisseur c = new Convertisseur(1.10);
        assertEquals(110.0, c.versDollars(100), 0.001);
    }
}
record Convertisseur(double taux) { double versDollars(double euros) { return euros * taux; } }
```

## Pièges courants

- Forcer un test sur une classe difficile à tester au lieu de revoir sa conception.
- Croire que le TDD ne sert qu'à vérifier : il aide aussi à concevoir.

## À retenir

- Un test difficile à écrire signale souvent une classe mal découpée.
- Écrire le test d'abord oblige à penser à l'usage de la classe.
