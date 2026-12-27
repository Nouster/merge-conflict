---
mot: NAMING
titre: "Naming (nommage)"
niveau: 1
voir_aussi: [NAME, DISPLAYNAME, METHOD]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un bon nom de test décrit un comportement."
    reponse: vrai
    explication: "On comprend l'échec sans lire le code."
    phrase: "Un nom de test décrit un comportement."
  - affirmation: "`test1` est un bon nom de test."
    reponse: faux
    explication: "Il ne dit rien de la règle."
    phrase: "Nommer les tests `test1`, `test2`."
---

## Définition

Le **naming** est la façon de **choisir des noms qui disent l'intention**. Un test bien nommé explique, sans ouvrir son code, le comportement qui a cassé.

## Analogie

Des étiquettes sur des bocaux : on trouve le sucre sans tout ouvrir.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertFalse;

class AgeTest {
    @Test
    void refuseUnAgeNegatif() { // le nom dit la règle
        assertFalse(-1 >= 0);
    }
}
```

## Pièges courants

- Nommer les tests `test1`, `test2`.
- Garder un nom qui ne correspond plus au contenu du test.

## À retenir

- Un nom de test décrit un comportement.
- Renommer quand le sens change.
