---
mot: FIXTURE
titre: Fixture
niveau: 2
voir_aussi: [STUB, PARAMETRE, ISOLATION]
docs:
  - titre: JUnit 5 User Guide – Test Instance Lifecycle
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-test-instance-lifecycle
defis:
  - affirmation: "Un état `static` modifiable partagé entre tests peut faire influencer un test par un autre."
    reponse: vrai
    explication: "Chaque test doit partir du même état."
    phrase: "Partager un état modifiable entre les tests (`static`) : un test en influence un autre."
  - affirmation: "`@BeforeAll` est le choix par défaut pour préparer une fixture."
    reponse: faux
    explication: "`@BeforeEach` par défaut ; `@BeforeAll` seulement si coûteux et non modifié."
    phrase: "`@BeforeEach` par défaut, `@BeforeAll` seulement si c'est coûteux et non modifié."
---

## Définition

Une **fixture** est l'état de départ connu dont un test a besoin : des objets créés, des données chargées, un fichier temporaire. En JUnit 5, on la prépare dans une méthode `@BeforeEach` (avant **chaque** test) ou `@BeforeAll` (une seule fois), et on la nettoie avec `@AfterEach` / `@AfterAll`.

## Analogie

La mise en place d'une cuisine avant le service : chaque poste a ses ingrédients prêts, toujours aux mêmes endroits, pour que chaque plat parte de la même base.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class FichierTest {
    @TempDir Path dossier;   // dossier temporaire neuf, supprimé après le test
    private Path notes;

    @BeforeEach
    void preparer() throws Exception {
        notes = Files.writeString(dossier.resolve("notes.txt"), "a\nb\nc");
    }

    @Test
    void compteLesLignes() throws Exception {
        assertEquals(3, Files.readAllLines(notes).size());
    }
}
```

## Pièges courants

- Partager un état modifiable entre les tests (`static`) : un test en influence un autre.
- Construire une fixture énorme dont chaque test n'utilise qu'une petite partie.
- Oublier de nettoyer ce qui sort de la JVM (fichiers, base de données).

## À retenir

- Même point de départ pour chaque test.
- `@BeforeEach` par défaut, `@BeforeAll` seulement si c'est coûteux et non modifié.
- `@TempDir` pour les fichiers.
