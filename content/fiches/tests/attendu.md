---
mot: ATTENDU
titre: Résultat attendu
niveau: 1
voir_aussi: [ASSERTION, ECHEC, VERT]
docs:
  - titre: JUnit 5 User Guide – Assertions
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Calculer l'attendu avec le code testé empêche le test de détecter quoi que ce soit."
    reponse: vrai
    explication: "L'attendu se fixe à la main."
    phrase: "Calculer l'attendu avec le même code que celui qu'on teste : le test ne peut plus rien détecter."
  - affirmation: "`assertNotNull` est un bon attendu quand on connaît la valeur exacte."
    reponse: faux
    explication: "Un attendu précis rend le test utile."
    phrase: "Choisir un attendu trop vague (`assertNotNull`) quand on connaît la valeur exacte."
---

## Définition

Le **résultat attendu** est la valeur que le test sait être correcte, fixée à l'avance. On la compare au **résultat obtenu**, calculé par le code testé. En JUnit, l'attendu est le **premier** argument de `assertEquals`.

## Analogie

Le corrigé d'un exercice : le professeur connaît la bonne réponse avant de lire la copie, et compare.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class Prix {
    static int ttc(int ht) {
        return ht * 120 / 100;
    }
}

class PrixTest {
    @Test
    void ajouteLaTva() {
        int attendu = 120;            // calculé à la main, pas par le code testé
        int obtenu = Prix.ttc(100);
        assertEquals(attendu, obtenu);
        // En cas d'échec : expected: <120> but was: <...>
    }
}
```

## Pièges courants

- Calculer l'attendu avec le même code que celui qu'on teste : le test ne peut plus rien détecter.
- Inverser attendu et obtenu : le message « expected … but was … » devient faux.
- Choisir un attendu trop vague (`assertNotNull`) quand on connaît la valeur exacte.

## À retenir

- L'attendu est fixé à l'avance, à la main.
- Premier argument de `assertEquals`.
- Un attendu précis rend le test utile.
