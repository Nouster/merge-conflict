---
mot: MESSAGE
titre: Message d'assertion
niveau: 2
voir_aussi: [ASSERT, FAILURE, EXPECTED]
docs:
  - titre: "JUnit – Assertions"
    url: https://docs.junit.org/current/user-guide/#writing-tests-assertions
defis:
  - affirmation: "En JUnit 5, le message se place en dernier."
    reponse: vrai
    explication: "Il était en premier en JUnit 4."
    phrase: "En JUnit 5, le message est le dernier argument."
  - affirmation: "Le message d'assertion s'affiche à chaque test réussi."
    reponse: faux
    explication: "Seulement en cas d'échec."
    phrase: "Il n'apparaît qu'en cas d'échec."
---

## Définition

Le **message** d'une assertion est un texte facultatif affiché **quand elle échoue**. En JUnit 5 il vient en dernier argument ; il explique la règle attendue sans relire le test.

## Analogie

L'étiquette sur un fusible : quand il saute, on sait quelle pièce regarder.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class RemiseTest {
    @Test
    void appliqueDixPourCent() {
        int total = 100 - 10;
        assertEquals(90, total, "La remise de 10 % doit être déduite"); // message en dernier
    }
}
```

## Pièges courants

- Le placer en premier comme en JUnit 4 : avec des chaînes, le test compile et compare de travers.
- Répéter ce que l'assertion dit déjà, au lieu d'expliquer la règle.

## À retenir

- En JUnit 5, le message est le dernier argument.
- Il n'apparaît qu'en cas d'échec.
