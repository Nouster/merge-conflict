---
mot: ABORTED
titre: "Test interrompu (aborted)"
niveau: 3
voir_aussi: [ASSUME, SKIP, FAILURE]
docs:
  - titre: "JUnit 5 User Guide – Assumptions"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Une hypothèse non remplie ne fait pas échouer le test."
    reponse: vrai
    explication: "Il est interrompu."
    phrase: "Hypothèse fausse : test interrompu, pas échoué."
  - affirmation: "Un bilan sans aucun échec prouve que chaque vérification a tourné."
    reponse: faux
    explication: "Des tests peuvent avoir été interrompus."
    phrase: "Lire un bilan sans échec comme la preuve que tout a été vérifié."
---

## Définition

Chez JUnit, un test **aborted** a été **interrompu parce qu'une hypothèse n'était pas remplie**. Il n'est compté ni comme réussi ni comme échoué.

## Analogie

Un match arrêté pour pluie : ni victoire ni défaite.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import org.junit.jupiter.api.Test;

class LinuxTest {
    @Test
    void seulementSousLinux() {
        assumeTrue(System.getProperty("os.name").startsWith("Linux")); // sinon aborted
        assertTrue(java.io.File.separatorChar == '/');
    }
}
```

## Pièges courants

- Lire un bilan sans échec comme la preuve que tout a été vérifié.
- Utiliser une hypothèse à la place d'une assertion : le bug passe inaperçu.

## À retenir

- Hypothèse fausse : test interrompu, pas échoué.
- Surveiller le nombre de tests interrompus.
