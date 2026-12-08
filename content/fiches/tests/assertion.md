---
mot: ASSERTION
titre: Assertion
niveau: 1
voir_aussi: [ATTENDU, ECHEC, JUNIT, FAIL]
docs:
  - titre: JUnit 5 User Guide – Assertions
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
  - titre: Javadoc – Assertions (JUnit 5)
    url: https://docs.junit.org/5.13.0/api/org.junit.jupiter.api/org/junit/jupiter/api/Assertions.html
defis:
  - affirmation: "Un test sans assertion passe toujours."
    reponse: vrai
    explication: "Il ne vérifie rien."
    phrase: "Écrire un test sans assertion : il passe toujours et ne vérifie rien."
  - affirmation: "Dans `assertEquals`, on met l'obtenu en premier."
    reponse: faux
    explication: "L'attendu d'abord, sinon le message d'échec est trompeur."
    phrase: "`assertEquals(attendu, obtenu)` : l'attendu d'abord."
---

## Définition

Une **assertion** est une affirmation vérifiée pendant le test : « ce résultat doit valoir 42 ». Si elle est vraie, le test continue ; si elle est fausse, le test **échoue** avec un message qui compare l'attendu et l'obtenu. En JUnit 5, elles sont dans la classe `Assertions` : `assertEquals`, `assertTrue`, `assertThrows`…

## Analogie

Le contrôle technique d'une voiture : une liste de points précis (freins, phares, pneus). Chaque point est vrai ou faux, et un seul point faux suffit à refuser la voiture.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class Panier {
    private int total;

    void ajouter(int prix) {
        if (prix < 0) throw new IllegalArgumentException("prix négatif");
        total += prix;
    }

    int total() {
        return total;
    }
}

class PanierTest {
    @Test
    void additionneLesPrix() {
        Panier panier = new Panier();
        panier.ajouter(10);
        panier.ajouter(5);
        assertEquals(15, panier.total());   // attendu, puis obtenu
        assertTrue(panier.total() > 0, "le total doit être positif");
    }

    @Test
    void refuseUnPrixNegatif() {
        Panier panier = new Panier();
        assertThrows(IllegalArgumentException.class, () -> panier.ajouter(-1));
    }
}
```

## Pièges courants

- Inverser l'attendu et l'obtenu dans `assertEquals` : le message d'échec devient trompeur.
- Écrire un test sans assertion : il passe toujours et ne vérifie rien.
- Comparer des `double` sans tolérance : utiliser `assertEquals(0.3, x, 1e-9)`.

## À retenir

- Une assertion fausse fait échouer le test.
- `assertEquals(attendu, obtenu)` : l'attendu d'abord.
- Un message d'échec clair fait gagner du temps : passer un texte en dernier argument.
