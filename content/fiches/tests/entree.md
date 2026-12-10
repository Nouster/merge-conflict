---
mot: ENTREE
titre: Donnée d'entrée
niveau: 1
voir_aussi: [CAS, ATTENDU, PARAMETRE]
docs:
  - titre: JUnit 5 – Tests paramétrés
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-parameterized-tests
defis:
  - affirmation: "On teste surtout des entrées « normales », les autres sont rares."
    reponse: faux
    explication: "Les bugs se cachent aux limites : 0, vide, négatif."
    phrase: "Les entrées limites attrapent le plus de bugs."
  - affirmation: "Pour chaque entrée, le test fixe le résultat attendu."
    reponse: vrai
    explication: "Une entrée sans attendu ne vérifie rien."
    phrase: "Chaque entrée va avec son résultat attendu."
---

## Définition

Une **entrée** est une valeur donnée à la méthode testée. Chaque cas de test associe **une entrée** et **le résultat attendu**. On choisit les entrées exprès : normales, limites, invalides.

## Analogie

Les ingrédients d'une recette : on change les ingrédients, et on regarde le gâteau.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AgeTest {
    @Test
    void majoriteAuxLimites() {
        assertEquals(false, Age.majeur(17));   // entrée juste avant la limite
        assertEquals(true, Age.majeur(18));    // entrée pile sur la limite
    }
}
class Age { static boolean majeur(int a) { return a >= 18; } }
```

## Pièges courants

- Ne tester qu'une entrée « normale ».
- Oublier les entrées vides, nulles ou négatives.

## À retenir

- Chaque entrée va avec son résultat attendu.
- Les entrées limites attrapent le plus de bugs.
