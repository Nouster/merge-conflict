---
mot: ASSERTALL
titre: assertAll
niveau: 1
voir_aussi: [ASSERTION, ASSERTEQUALS, ECHEC]
docs:
  - titre: JUnit 5 – Assertions groupées
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Avec `assertAll`, le test s'arrête à la première vérification fausse."
    reponse: faux
    explication: "Il les lance toutes et signale chaque échec."
    phrase: "`assertAll` exécute toutes les vérifications et signale chaque échec."
  - affirmation: "`assertAll` prend des lambdas, une par vérification."
    reponse: vrai
    explication: "Chacune est exécutée, même si une autre échoue."
    phrase: "`assertAll` prend une lambda par vérification."
---

## Définition

`assertAll` **groupe plusieurs vérifications** et les exécute **toutes**, même si l'une échoue. Le rapport liste alors tous les problèmes d'un coup, au lieu de les découvrir un par un.

## Analogie

Le contrôle technique : on reçoit la liste de tous les défauts, pas seulement le premier.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AdresseTest {
    record Adresse(String ville, String cp) {}
    @Test
    void adresseComplete() {
        Adresse a = new Adresse("Lyon", "69001");
        assertAll(() -> assertEquals("Lyon", a.ville()),
                  () -> assertEquals("69001", a.cp()));   // les deux sont vérifiées
    }
}
```

## Pièges courants

- Croire que la première vérification fausse arrête les suivantes : avec `assertAll`, non.
- Grouper des vérifications qui n'ont rien à voir entre elles dans un seul test.

## À retenir

- `assertAll` exécute toutes les vérifications et signale chaque échec.
- `assertAll` prend une lambda par vérification.
