---
mot: READ
titre: "Read"
niveau: 1
voir_aussi: [CREATE, UPDATE, DELETE]
docs:
  - titre: "Javadoc – Files"
    url: https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html
defis:
  - affirmation: "Un test prépare les données qu'il va lire."
    reponse: vrai
    explication: "Il ne dépend alors d'aucune machine."
    phrase: "Un test prépare les données qu'il va lire."
  - affirmation: "Une simple lecture peut librement modifier les données."
    reponse: faux
    explication: "Lire ne doit rien changer."
    phrase: "Faire modifier des données par une opération censée seulement lire."
---

## Définition

Read, ou lire, c'est **consulter une donnée sans la modifier**. C'est le R de CRUD, avec Create, Update et Delete.

## Analogie

Feuilleter un livre à la bibliothèque : on le consulte sans écrire dedans.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import java.nio.file.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
class LectureTest {
    @Test void relit(@TempDir Path dir) throws Exception {
        Path f = Files.writeString(dir.resolve("a.txt"), "ok");
        assertEquals("ok", Files.readString(f)); // lecture
    }
}
```

## Pièges courants

- Faire modifier des données par une opération censée seulement lire.
- Lire dans un test un fichier qui n'existe que sur sa propre machine.

## À retenir

- Lire ne change rien.
- Un test prépare les données qu'il va lire.
