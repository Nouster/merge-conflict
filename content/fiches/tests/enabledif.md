---
mot: ENABLEDIF
titre: "@EnabledIf (JUnit 5)"
niveau: 3
voir_aussi: [DISABLED, SKIP, ASSUME, ANNOTATION]
docs:
  - titre: "JUnit 5 – Conditional Execution"
    url: https://docs.junit.org/current/user-guide/#writing-tests-conditional-execution
defis:
  - affirmation: "Il faut surveiller le nombre de tests ignorés."
    reponse: vrai
    explication: "Un test ignoré ne protège rien."
    phrase: "Surveiller le nombre de tests ignorés."
  - affirmation: "Une condition est un bon moyen de cacher un test instable."
    reponse: faux
    explication: "On corrige la cause."
    phrase: "Utiliser une condition pour cacher un test instable."
---

## Définition

`@EnabledIf` **n'exécute un test que si une méthode booléenne répond vrai**. Sinon le test apparaît comme ignoré dans le rapport.

## Analogie

Une terrasse qui n'ouvre que s'il fait beau : la condition est vérifiée avant de sortir les tables.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIf;

class DroitsTest {
    @Test
    @EnabledIf("surLinux") // méthode évaluée avant le test
    void droitsDuFichier() {
    }

    boolean surLinux() {
        return System.getProperty("os.name").startsWith("Linux");
    }
}
```

## Pièges courants

- Laisser une condition toujours fausse : le test ne tourne plus jamais.
- Utiliser une condition pour cacher un test instable.

## À retenir

- La méthode renvoie un booléen.
- Surveiller le nombre de tests ignorés.
