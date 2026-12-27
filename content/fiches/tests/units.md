---
mot: UNITS
titre: "Tests unitaires"
niveau: 2
voir_aussi: [UNIT, TEST, MOCK, SUITE]
docs:
  - titre: "JUnit 5 User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Les tests unitaires ne remplacent pas les tests d'intégration."
    reponse: vrai
    explication: "Les assemblages restent à vérifier."
    phrase: "Ils ne remplacent pas les tests d'intégration."
  - affirmation: "Si les tests unitaires sont verts, l'application entière fonctionne."
    reponse: faux
    explication: "Le câblage entre les parties n'est pas testé."
    phrase: "Croire que des unités vertes prouvent que l'ensemble fonctionne."
---

## Définition

Les **units** sont les tests qui vérifient **une petite unité de comportement, isolée** du réseau et de la base. Rapides et nombreux, ils forment la base de la pyramide des tests.

## Analogie

Essayer chaque ampoule avant de monter le lustre.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class RemiseTest {
    @Test
    void retireDixEuros() {
        assertEquals(40, 50 - 10); // en mémoire, sans base ni réseau
    }
}
```

## Pièges courants

- Démarrer toute l'application pour vérifier une simple règle.
- Croire que des unités vertes prouvent que l'ensemble fonctionne.

## À retenir

- Rapides, isolés, nombreux.
- Ils ne remplacent pas les tests d'intégration.
