---
mot: TRIANGULER
titre: Trianguler
niveau: 2
voir_aussi: [TDD, PETITSPAS, EVIDENTE]
docs:
  - titre: Kent Beck – Test-Driven Development by Example
    url: https://www.oreilly.com/library/view/test-driven-development/0321146530/
defis:
  - affirmation: "Avec un seul exemple, on est sûr que le code est général."
    reponse: faux
    explication: "`return 4;` passe aussi."
    phrase: "Avec un seul exemple, une valeur en dur peut suffire."
  - affirmation: "Un deuxième exemple oblige à remplacer la valeur en dur par un vrai calcul."
    reponse: vrai
    explication: "C'est trianguler."
    phrase: "Un deuxième exemple oblige à écrire la vraie règle."
---

## Définition

**Trianguler**, c'est ajouter un **deuxième exemple** quand le premier peut être satisfait par une **valeur en dur**. Les deux exemples ensemble obligent à écrire la **vraie règle**.

## Analogie

Un GPS : avec un seul satellite on ne sait pas où on est ; avec plusieurs, la position apparaît.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class SommeTest {
    static int somme(int a, int b) { return a + b; }   // avec le seul premier test, « return 4; » passait

    @Test void deuxPlusDeux() { assertEquals(4, somme(2, 2)); }
    @Test void troisPlusCinq() { assertEquals(8, somme(3, 5)); }   // 2e exemple : on triangule
}
```

## Pièges courants

- Généraliser trop tôt, sans exemple qui l'exige.
- S'arrêter à un seul exemple : le code peut être une valeur en dur.

## À retenir

- Avec un seul exemple, une valeur en dur peut suffire.
- Un deuxième exemple oblige à écrire la vraie règle.
