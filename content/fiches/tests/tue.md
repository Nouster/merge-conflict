---
mot: TUE
titre: Mutant tué
niveau: 3
voir_aussi: [MUTANT, SURVIVANT, MUTATION]
docs:
  - titre: PIT – Mutation testing
    url: https://pitest.org/
defis:
  - affirmation: "Un mutant est tué quand le code ne compile plus."
    reponse: faux
    explication: "Il est tué quand un test échoue contre lui."
    phrase: "Un mutant est tué quand un test échoue contre lui."
  - affirmation: "Le score de mutation est la part des mutants tués."
    reponse: vrai
    explication: "Par exemple 85 %."
    phrase: "Le score de mutation est la part des mutants tués."
---

## Définition

Un mutant est **tué** quand **au moins un test échoue** contre lui : la modification a été détectée. Le **score de mutation** est la part de mutants tués ; il mesure la **force** des tests mieux que la couverture.

## Analogie

L'alarme a sonné à l'exercice incendie : le système de détection marche.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MajoriteTest {
    static boolean majeur(int age) { return age >= 18; }

    @Test
    void dixHuitAnsEstMajeur() { assertTrue(majeur(18)); }   // tue le mutant « age > 18 »
}
```

## Pièges courants

- Croire qu'un mutant qui fait planter la compilation compte comme tué : il est simplement écarté.
- Viser 100 % de mutants tués : certains sont équivalents.

## À retenir

- Un mutant est tué quand un test échoue contre lui.
- Le score de mutation est la part des mutants tués.
