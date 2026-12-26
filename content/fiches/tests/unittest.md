---
mot: UNITTEST
titre: "Test unitaire"
niveau: 1
voir_aussi: [UNIT, TEST, MOCK, ASSERT]
docs:
  - titre: "JUnit 5 – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test unitaire se passe de base de données et de réseau."
    reponse: vrai
    explication: "Il est isolé."
    phrase: "Un test unitaire est petit, isolé et rapide."
  - affirmation: "Un bon test unitaire vérifie dix comportements à la fois."
    reponse: faux
    explication: "Un seul comportement par test."
    phrase: "Un test vérifie un seul comportement."
---

## Définition

Un **test unitaire** vérifie **un petit morceau de code isolé**, sans base de données ni réseau. Il est rapide et, quand il échoue, désigne précisément l'endroit à corriger.

## Analogie

Vérifier chaque brique avant de monter le mur.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class AbsTest {
    @Test
    void valeurAbsolue() {
        assertEquals(3, Math.abs(-3)); // une seule petite chose
    }
}
```

## Pièges courants

- Appeler unitaire un test qui démarre toute l'application.
- Vérifier dix comportements dans un seul test.

## À retenir

- Un test unitaire est petit, isolé et rapide.
- Un test vérifie un seul comportement.
