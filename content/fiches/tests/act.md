---
mot: ACT
titre: Act (motif AAA)
niveau: 1
voir_aussi: [ARRANGE, ASSERTION, CAS]
docs:
  - titre: Microsoft – Bonnes pratiques des tests unitaires (AAA)
    url: https://learn.microsoft.com/fr-fr/dotnet/core/testing/unit-testing-best-practices
defis:
  - affirmation: "Un bon test appelle plusieurs méthodes différentes dans son étape Act."
    reponse: faux
    explication: "Un seul appel : sinon on ne sait plus ce qui casse."
    phrase: "L'étape Act appelle la méthode testée, une seule fois."
  - affirmation: "L'étape Act tient souvent en une seule ligne."
    reponse: vrai
    explication: "L'appel de la méthode testée."
    phrase: "L'étape Act tient souvent en une seule ligne."
---

## Définition

**Act** est la deuxième étape du motif AAA : on **appelle la méthode testée**, une seule fois, avec les données préparées. C'est l'action dont on va vérifier l'effet.

## Analogie

Appuyer sur le bouton de l'ascenseur : une action, puis on regarde ce qui se passe.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PrixTest {
    @Test
    void remiseDeDixPourcent() {
        Prix prix = new Prix(100);         // Arrange
        int apres = prix.remise(10);       // Act : un seul appel
        assertEquals(90, apres);           // Assert
    }
}
record Prix(int valeur) { int remise(int pourcent) { return valeur * (100 - pourcent) / 100; } }
```

## Pièges courants

- Appeler plusieurs méthodes testées dans le même test.
- Mettre des vérifications au milieu de l'étape Act.

## À retenir

- L'étape Act appelle la méthode testée, une seule fois.
- L'étape Act tient souvent en une seule ligne.
