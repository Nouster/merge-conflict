---
mot: RAPIDE
titre: Test rapide
niveau: 1
voir_aussi: [FIRST, UNITAIRE, ETIQUETTE]
docs:
  - titre: Martin Fowler – Unit Test
    url: https://martinfowler.com/bliki/UnitTest.html
defis:
  - affirmation: "Un test unitaire qui prend une seconde est rapide."
    reponse: faux
    explication: "Avec mille tests, cela fait plus d'un quart d'heure."
    phrase: "Un test unitaire prend quelques millisecondes."
  - affirmation: "Un test lent finit par ne plus être lancé."
    reponse: vrai
    explication: "On le saute pour gagner du temps."
    phrase: "Un test lent finit par ne plus être lancé."
---

## Définition

Un test unitaire doit être **rapide** : quelques millisecondes. On veut lancer **toute la suite** en quelques secondes, à chaque modification. Ce qui est lent (base, réseau, disque) se teste à part.

## Analogie

Un correcteur orthographique : utile parce qu'il souligne pendant qu'on tape, pas le lendemain.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MotDePasseTest {
    @Test
    void troisCaracteresEstTropCourt() {   // pur calcul : quelques millisecondes
        assertTrue("abc".length() < 8);
    }
}
```

## Pièges courants

- Mettre un `Thread.sleep` dans un test unitaire.
- Toucher la base de données ou le réseau dans un test unitaire.

## À retenir

- Un test unitaire prend quelques millisecondes.
- Un test lent finit par ne plus être lancé.
