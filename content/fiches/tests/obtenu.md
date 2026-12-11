---
mot: OBTENU
titre: Valeur obtenue
niveau: 1
voir_aussi: [ATTENDU, ASSERTION, ECHEC]
docs:
  - titre: Guide utilisateur JUnit 5
    url: https://junit.org/junit5/docs/current/user-guide/
defis:
  - affirmation: "Dans `assertEquals`, l'obtenu est le premier argument."
    reponse: faux
    explication: "C'est `assertEquals(attendu, obtenu)`."
    phrase: "`assertEquals(attendu, obtenu)`."
  - affirmation: "L'obtenu est ce que le code a vraiment produit."
    reponse: vrai
    explication: "À comparer à l'attendu."
    phrase: "Ce que le code a vraiment produit."
---

## Définition

La valeur **obtenue** est ce que le code testé a **vraiment produit**. L'assertion la compare à la valeur **attendue** : si elles diffèrent, le test échoue et affiche les deux.

## Analogie

Une recette de gâteau : la photo du livre est l'attendu, le gâteau sorti du four est l'obtenu.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class TvaTest {
    @Test
    void ajouteLaTva() {
        double obtenu = 100 * 1.2;
        assertEquals(120.0, obtenu, 0.001); // attendu d'abord, obtenu ensuite
    }
}
```

## Pièges courants

- Inverser attendu et obtenu dans `assertEquals` : le message d'échec dit le contraire de la réalité.
- Calculer l'attendu avec le même code que celui qu'on teste : le test ne peut plus échouer.

## À retenir

- Ce que le code a vraiment produit.
- `assertEquals(attendu, obtenu)`.
