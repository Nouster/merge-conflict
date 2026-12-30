---
mot: TEST
titre: "Test automatisé"
niveau: 1
voir_aussi: [INTEGRATION]
docs:
  - titre: "JUnit – Guide utilisateur"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "JUnit exécute les méthodes marquées `@Test`."
    reponse: vrai
    explication: "L'annotation désigne la méthode à lancer."
    phrase: "`@Test` marque la méthode à lancer."
  - affirmation: "Un test sans vérification prouve que le résultat est bon."
    reponse: faux
    explication: "Il montre seulement que le code ne plante pas."
    phrase: "Oublier l'assertion : le test passe sans rien vérifier."
---

## Définition

Un **test** est **du code qui vérifie automatiquement** qu'un autre code fait ce qu'on attend. Il prépare une situation, exécute le code, puis compare le résultat à l'attendu.

## Analogie

Goûter la sauce avant de servir, à chaque fois et sans oublier.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class SommeTest {
    @Test   // JUnit lance cette méthode
    void additionne() {
        assertEquals(5, 2 + 3);
    }
}
```

## Pièges courants

- Oublier l'assertion : le test passe sans rien vérifier.
- N'avoir jamais vu le test échouer : il ne vérifie peut-être rien.

## À retenir

- Préparer, exécuter, comparer.
- `@Test` marque la méthode à lancer.
