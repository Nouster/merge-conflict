---
mot: AFTEREACH
titre: "@AfterEach"
niveau: 1
voir_aussi: [BEFOREEACH, AFTERALL]
docs:
  - titre: JUnit 5 – Cycle de vie des tests
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-classes-and-methods
defis:
  - affirmation: "`@AfterEach` ne tourne pas si le test a échoué."
    reponse: faux
    explication: "Il tourne même après un échec."
    phrase: "`@AfterEach` tourne même après un échec."
  - affirmation: "`@AfterEach` sert à nettoyer ce qu'un test a créé."
    reponse: vrai
    explication: "Fichier, donnée, connexion."
    phrase: "`@AfterEach` nettoie ce qu'un test a créé."
---

## Définition

`@AfterEach` marque une méthode lancée **après chaque test**, qu'il ait réussi ou échoué. On y **nettoie** ce que le test a créé, pour que le suivant parte d'un état propre.

## Analogie

Essuyer le plan de travail après chaque recette.

## En Java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class ExportTest {
    Path fichier = Path.of("export.csv");

    @Test
    void ecrit() throws Exception { Files.writeString(fichier, "a;b"); }

    @AfterEach
    void nettoyer() throws Exception { Files.deleteIfExists(fichier); }   // même si le test échoue
}
```

## Pièges courants

- Nettoyer à la fin du test lui-même : si une assertion échoue avant, le nettoyage n'a pas lieu.
- Oublier de nettoyer : le test suivant voit des restes.

## À retenir

- `@AfterEach` tourne même après un échec.
- `@AfterEach` nettoie ce qu'un test a créé.
