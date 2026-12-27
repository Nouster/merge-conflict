---
mot: LIFECYCLE
titre: "Cycle de vie d'un test"
niveau: 2
voir_aussi: [BEFOREALL, AFTEREACH, AFTERALL, ISOLATION]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "`PER_CLASS` permet d'écrire un `@BeforeAll` non statique."
    reponse: vrai
    explication: "L'instance existe déjà avant le premier test."
    phrase: "`PER_CLASS` permet un `@BeforeAll` non statique."
  - affirmation: "Par défaut, un champ modifié par un test est conservé pour le suivant."
    reponse: faux
    explication: "Chaque test reçoit une instance neuve."
    phrase: "Croire qu'un champ modifié par un test garde sa valeur au suivant avec le mode par défaut."
---

## Définition

Le cycle de vie décrit **quand JUnit crée l'instance de test et appelle les méthodes de préparation et de nettoyage**. Par défaut il est `PER_METHOD` : chaque test reçoit une instance neuve, ce qui évite les fuites d'état.

## Analogie

Une salle d'examen : soit on donne une copie neuve à chaque exercice, soit on garde la même pour tous.

## En Java

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.api.TestInstance.Lifecycle;

@TestInstance(Lifecycle.PER_CLASS) // une seule instance pour toute la classe
class CompteurTest {
    private int appels;

    @Test
    void premier() {
        appels++; // la valeur reste visible des autres tests
    }
}
```

## Pièges courants

- Croire qu'un champ modifié par un test garde sa valeur au suivant avec le mode par défaut.
- Partager une seule instance puis dépendre de l'ordre des tests.

## À retenir

- `PER_METHOD` par défaut : une instance par test.
- `PER_CLASS` permet un `@BeforeAll` non statique.
