---
mot: LOCK
titre: "Verrou et ResourceLock"
niveau: 3
voir_aussi: [THREAD, ATOMIC, FLAKY, LATCH]
docs:
  - titre: "JUnit 5 – Parallel Execution"
    url: https://docs.junit.org/current/user-guide/#writing-tests-parallel-execution
defis:
  - affirmation: "Un verrou ne remet pas la ressource dans son état initial."
    reponse: vrai
    explication: "Le nettoyage reste à faire."
    phrase: "Il ne remet pas la ressource dans son état initial."
  - affirmation: "Verrouiller très large profite au parallélisme."
    reponse: faux
    explication: "Les tests s'attendent les uns les autres."
    phrase: "Verrouiller trop large et perdre tout l'intérêt du parallélisme."
---

## Définition

Un verrou **réserve une ressource partagée à un seul utilisateur à la fois**. En tests parallèles, `@ResourceLock` empêche deux tests de se gêner sur elle.

## Analogie

La clé des toilettes d'un café : tant qu'elle est prise, les autres attendent.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.parallel.ResourceLock;
import org.junit.jupiter.api.parallel.Resources;

class LangueTest {
    @Test
    @ResourceLock(Resources.SYSTEM_PROPERTIES) // accès exclusif
    void changeLaLangue() {
        System.setProperty("user.language", "fr");
    }
}
```

## Pièges courants

- Verrouiller trop large et perdre tout l'intérêt du parallélisme.
- Prendre deux verrous dans des ordres différents, ce qui peut bloquer pour toujours.

## À retenir

- Un verrou protège une ressource partagée.
- Il ne remet pas la ressource dans son état initial.
