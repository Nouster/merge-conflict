---
mot: DISABLED
titre: "@Disabled"
niveau: 1
voir_aussi: [ANNOTATION, RAPPORT]
docs:
  - titre: JUnit 5 – Désactiver des tests
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-disabling
defis:
  - affirmation: "Un test `@Disabled` est supprimé du rapport."
    reponse: faux
    explication: "Il apparaît comme ignoré, avec sa raison."
    phrase: "Un test désactivé apparaît comme ignoré dans le rapport."
  - affirmation: "On donne toujours une raison à `@Disabled`."
    reponse: vrai
    explication: "Avec, si possible, le numéro du ticket."
    phrase: "On donne toujours une raison à `@Disabled`."
---

## Définition

`@Disabled` met un test **de côté** : JUnit ne le lance pas, mais le **signale comme ignoré** dans le rapport. On écrit **pourquoi**, pour que quelqu'un pense à le réactiver.

## Analogie

Un panneau « en travaux » : la route existe, mais on ne passe pas pour l'instant.

## En Java

```java
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;

class PaiementTest {
    @Test
    @Disabled("En attente du correctif #42 : l'API de test est en panne")
    void paiementParCarte() {
        // …
    }
}
```

## Pièges courants

- Désactiver un test sans raison : personne ne le réactivera.
- Désactiver un test qui échoue au lieu de corriger le bug.

## À retenir

- On donne toujours une raison à `@Disabled`.
- Un test désactivé apparaît comme ignoré dans le rapport.
