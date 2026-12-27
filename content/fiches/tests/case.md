---
mot: CASE
titre: "Case (cas de test)"
niveau: 1
voir_aussi: [SUITE, TEST, EXPECTED]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Les cas d'erreur méritent aussi des tests."
    reponse: vrai
    explication: "Ils font partie du comportement."
    phrase: "Couvrir aussi les erreurs."
  - affirmation: "Un seul cas de test devrait vérifier toutes les règles."
    reponse: faux
    explication: "Un cas par règle."
    phrase: "Mettre plusieurs règles dans un seul cas."
---

## Définition

Un **test case** est **un scénario précis : une situation, une action, un résultat attendu**. Chaque cas vérifie une seule règle, ce qui désigne vite le coupable.

## Analogie

Une question d'un contrôle : un énoncé et une bonne réponse.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AbsTest {
    @Test
    void nombreNegatif() { // un cas : entrée -3, attendu 3
        assertEquals(3, Math.abs(-3));
    }
}
```

## Pièges courants

- Mettre plusieurs règles dans un seul cas.
- Oublier les cas d'erreur.

## À retenir

- Un cas = une règle.
- Couvrir aussi les erreurs.
