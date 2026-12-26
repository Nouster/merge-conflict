---
mot: ASSUME
titre: "Assumption (hypothèse de test)"
niveau: 2
voir_aussi: [SKIP, ABORT, ASSERT, DISABLED]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Une hypothèse fausse ne fait pas échouer le test."
    reponse: vrai
    explication: "Il est marqué abandonné."
    phrase: "Hypothèse fausse : test abandonné, pas rouge."
  - affirmation: "Une hypothèse peut remplacer l'assertion sur le résultat."
    reponse: faux
    explication: "Un bug passerait alors pour un test ignoré."
    phrase: "Utiliser une hypothèse à la place d'une assertion : un bug devient un test ignoré."
---

## Définition

Une méthode `assume…` vérifie **un prérequis du test, pas le résultat attendu**. Si l'hypothèse est fausse, JUnit marque le test comme abandonné au lieu de le faire échouer.

## Analogie

Un match en plein air annulé pour cause d'orage : personne n'a perdu.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import org.junit.jupiter.api.Test;

class CheminTest {
    @Test
    void separateurUnix() {
        assumeTrue(System.getProperty("os.name").startsWith("Linux")); // prérequis
        assertEquals("/", java.io.File.separator);
    }
}
```

## Pièges courants

- Utiliser une hypothèse à la place d'une assertion : un bug devient un test ignoré.
- Ne jamais regarder les tests abandonnés, qui peuvent ne tourner nulle part.

## À retenir

- Hypothèse fausse : test abandonné, pas rouge.
- Réservée aux conditions d'environnement.
