---
mot: WRITE
titre: "Écrire (write)"
niveau: 3
voir_aussi: [FILE, TEMPDIR, READ]
docs:
  - titre: "Java API – Files"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html
defis:
  - affirmation: "Un `@TempDir` évite qu'un test laisse des fichiers dans le projet."
    reponse: vrai
    explication: "JUnit le supprime après le test."
    phrase: "Écrire dans un `@TempDir`."
  - affirmation: "Un `Writer` non fermé garantit que tout est déjà sur le disque."
    reponse: faux
    explication: "Le tampon peut être perdu."
    phrase: "Oublier de fermer un `Writer` : une partie des données peut rester en mémoire tampon."
---

## Définition

**Write** signifie **écrire des données** vers un fichier, un flux ou la console. Dans un test, on écrit dans un dossier temporaire pour ne rien laisser derrière soi.

## Analogie

Un brouillon sur une ardoise : on écrit, on vérifie, on efface.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class NoteTest {
    @Test void ecritPuisRelit(@TempDir Path dossier) throws IOException {
        Path note = dossier.resolve("note.txt");
        Files.writeString(note, "ok");   // supprimé avec le dossier
        assertEquals("ok", Files.readString(note));
    }
}
```

## Pièges courants

- Écrire dans un chemin fixe du projet : les tests se marchent dessus.
- Oublier de fermer un `Writer` : une partie des données peut rester en mémoire tampon.

## À retenir

- Écrire dans un `@TempDir`.
- Fermer ce qu'on ouvre.
