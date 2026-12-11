---
mot: CAS
titre: Cas de test
niveau: 1
voir_aussi: [ASSERTION, UNITAIRE, ATTENDU]
docs:
  - titre: Guide utilisateur JUnit 5
    url: https://junit.org/junit5/docs/current/user-guide/
defis:
  - affirmation: "Les bugs se cachent souvent dans les cas limites : vide, zéro, négatif."
    reponse: vrai
    explication: "Pas seulement le cas qui marche."
    phrase: "Tester seulement le cas qui marche : les bugs se cachent dans les cas limites (vide, zéro, négatif)."
  - affirmation: "Vérifier dix cas dans un seul test rend le diagnostic plus facile."
    reponse: faux
    explication: "Au premier échec, on ne sait pas lequel."
    phrase: "Vérifier dix cas dans un seul test : au premier échec, on ne sait pas lequel."
---

## Définition

Un **cas de test** est une **situation précise** à vérifier : des données d'entrée et le résultat attendu. Un test bien écrit vérifie un seul cas, et son nom le décrit.

## Analogie

Les questions d'un examen : chacune vérifie un point, et on sait tout de suite laquelle a été ratée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class TotalTest {
    static int total(List<Integer> prix) {
        return prix.stream().mapToInt(Integer::intValue).sum();
    }

    @Test
    void panierVideCouteZero() { // un cas : le panier vide
        assertEquals(0, total(List.of()));
    }

    @Test
    void additionneLesPrix() { // un autre cas
        assertEquals(30, total(List.of(10, 20)));
    }
}
```

## Pièges courants

- Tester seulement le cas qui marche : les bugs se cachent dans les cas limites (vide, zéro, négatif).
- Vérifier dix cas dans un seul test : au premier échec, on ne sait pas lequel.

## À retenir

- Une situation, des données, un résultat attendu.
- Un test = un cas, nommé clairement.
