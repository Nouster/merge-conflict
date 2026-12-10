---
mot: REPRODUCTIBLE
titre: Bug reproductible
niveau: 1
voir_aussi: [MINIMAL, BUG, DEBUG]
docs:
  - titre: Stack Overflow – How to create a Minimal, Reproducible Example
    url: https://stackoverflow.com/help/minimal-reproducible-example
defis:
  - affirmation: "Un bug qu'on n'arrive pas à reproduire est forcément réglé."
    reponse: faux
    explication: "Il peut revenir : on ne sait juste pas quand."
    phrase: "Un bug qu'on ne reproduit pas n'est pas forcément réglé."
  - affirmation: "Un bug reproductible peut devenir un test automatique."
    reponse: vrai
    explication: "Les étapes sont connues."
    phrase: "Un bug reproductible peut devenir un test automatique."
---

## Définition

Un bug est **reproductible** quand on sait le **faire réapparaître** à volonté, avec des étapes précises. C'est la première étape d'un débogage : ce qu'on reproduit, on peut l'observer, le corriger et le tester.

## Analogie

Un bruit dans la voiture : le garagiste le trouve vite si tu sais le refaire en roulant à 50.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class DateTest {
    @Test
    void annee2024EstBissextile() {   // étapes fixées : le bug se reproduit à chaque fois
        assertEquals(366, java.time.Year.of(2024).length());
    }
}
```

## Pièges courants

- Décrire un bug sans les étapes pour le reproduire.
- Croire qu'un bug disparu tout seul est corrigé.

## À retenir

- Un bug reproductible peut devenir un test automatique.
- Un bug qu'on ne reproduit pas n'est pas forcément réglé.
