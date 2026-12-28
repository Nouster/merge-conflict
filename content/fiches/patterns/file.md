---
mot: FILE
titre: "Fichier (file)"
niveau: 2
voir_aussi: []
docs:
  - titre: "Documentation Java – Files"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html
defis:
  - affirmation: "`Files.readString` charge tout le fichier en mémoire."
    reponse: vrai
    explication: "À éviter pour un très gros fichier."
    phrase: "Lire d'un bloc un fichier énorme : mieux vaut le parcourir ligne par ligne."
  - affirmation: "Un flux ouvert sur un fichier se ferme toujours tout seul."
    reponse: faux
    explication: "Il faut le fermer, par exemple avec `try (…)`."
    phrase: "Un flux ouvert se ferme : `try (…)` s'en charge."
---

## Définition

Un **fichier** (*file*) est une **suite de données** nommée et enregistrée sur disque. En Java, on le désigne avec `Path` et on le lit avec `Files` ; un flux ouvert dessus doit être **fermé** après usage.

## Analogie

Un classeur emprunté aux archives : on le consulte, puis on le rend.

## En Java

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

class Lecture {
    long lignes(Path fichier) throws IOException {
        try (var flux = Files.lines(fichier)) {   // fermé à la fin du bloc
            return flux.count();
        }
    }
}
```

## Pièges courants

- Lire d'un bloc un fichier énorme : mieux vaut le parcourir ligne par ligne.
- Oublier de fermer un flux : le système finit par manquer de descripteurs.

## À retenir

- `Path` désigne le fichier, `Files` agit dessus.
- Un flux ouvert se ferme : `try (…)` s'en charge.
