---
mot: TEMPDIR
titre: "@TempDir"
niveau: 2
voir_aussi: [FIXTURE, AFTEREACH, NETTOYAGE]
docs:
  - titre: JUnit 5 – @TempDir
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-built-in-extensions-TempDirectory
defis:
  - affirmation: "Avec `@TempDir`, il faut effacer le dossier à la fin du test."
    reponse: faux
    explication: "JUnit le supprime tout seul."
    phrase: "JUnit supprime le dossier temporaire tout seul."
  - affirmation: "Chaque test reçoit un dossier temporaire neuf."
    reponse: vrai
    explication: "Les tests ne se gênent pas."
    phrase: "Chaque test reçoit un dossier temporaire neuf."
---

## Définition

`@TempDir` donne au test un **dossier temporaire neuf**, que JUnit **supprime** à la fin. On y écrit des fichiers sans risquer de salir le projet ni de gêner un autre test.

## Analogie

Une feuille de brouillon distribuée à chaque élève, ramassée et jetée à la fin.

## En Java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ExportTest {
    @TempDir Path dossier;   // neuf pour chaque test, effacé à la fin

    @Test
    void ecritLeFichier() throws Exception {
        Path f = dossier.resolve("export.csv");
        Files.writeString(f, "a;b");
        assertTrue(Files.exists(f));
    }
}
```

## Pièges courants

- Écrire dans un dossier fixe du projet : les tests se gênent et laissent des restes.
- Nettoyer à la main un dossier que JUnit efface déjà.

## À retenir

- JUnit supprime le dossier temporaire tout seul.
- Chaque test reçoit un dossier temporaire neuf.
