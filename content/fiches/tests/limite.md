---
mot: LIMITE
titre: Valeur limite
niveau: 2
voir_aussi: [BORD, EQUIVALENCE, CAS]
docs:
  - titre: ISTQB – Glossaire (analyse des valeurs limites)
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Tester une valeur au milieu de chaque plage suffit."
    reponse: faux
    explication: "Les bugs se cachent aux frontières."
    phrase: "Les bugs se cachent aux frontières."
  - affirmation: "Pour une limite à 18, on teste 17, 18 et 19."
    reponse: vrai
    explication: "Juste avant, pile dessus, juste après."
    phrase: "On teste juste avant, sur et juste après chaque limite."
---

## Définition

Une **valeur limite** se trouve à la **frontière** entre deux comportements : 0, la taille maximale, l'âge de la majorité. L'**analyse des valeurs limites** teste juste **avant**, **sur** et juste **après** chaque frontière, là où se cachent les erreurs de `<` et `<=`.

## Analogie

Une barrière de parking : le bug, c'est la voiture qui touche la barrière, pas celle qui passe loin.

## En Java

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class MajoriteTest {
    static boolean majeur(int age) { return age >= 18; }

    @ParameterizedTest
    @CsvSource({"17, false", "18, true", "19, true"})   // avant, sur, après la limite
    void autourDe18(int age, boolean attendu) {
        assertEquals(attendu, majeur(age));
    }
}
```

## Pièges courants

- Ne tester que des valeurs « au milieu ».
- Oublier les limites hautes : taille maximale, dernier jour du mois.

## À retenir

- Les bugs se cachent aux frontières.
- On teste juste avant, sur et juste après chaque limite.
