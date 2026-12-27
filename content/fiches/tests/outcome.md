---
mot: OUTCOME
titre: Outcome (issue d'un test)
niveau: 2
voir_aussi: [PASS, FAIL, ERROR, ASSUME]
docs:
  - titre: Guide JUnit
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test interrompu ne prouve rien sur le code."
    reponse: vrai
    explication: "La vérification n'a pas eu lieu."
    phrase: "Un test interrompu n'a rien prouvé."
  - affirmation: "Un test ignoré vaut un test réussi."
    reponse: faux
    explication: "Il n'a rien vérifié du tout."
    phrase: "Lire un test interrompu ou ignoré comme un test réussi."
---

## Définition

L'outcome est **le verdict final d'une exécution** : réussi, échoué, interrompu ou ignoré. Les rapports et la CI s'appuient sur lui pour décider si le changement peut avancer.

## Analogie

Le résultat d'un contrôle technique : accepté, refusé, ou contrôle abandonné parce que la voiture n'a pas pu être examinée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import org.junit.jupiter.api.Test;

class IssueTest {
    @Test
    void sommeSousLinux() {
        // hypothèse fausse : le test est interrompu, pas en échec
        assumeTrue(System.getProperty("os.name").contains("Linux"));
        assertEquals(4, 2 + 2);
    }
}
```

## Pièges courants

- Lire un test interrompu ou ignoré comme un test réussi.
- Confondre un échec d'assertion avec une erreur venue d'une exception inattendue, dans un rapport.

## À retenir

- Un test interrompu n'a rien prouvé.
- La CI décide à partir des verdicts.
