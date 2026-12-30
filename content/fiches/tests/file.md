---
mot: FILE
titre: "File"
niveau: 1
voir_aussi: [PACKAGE, IMPORT, OUTPUT]
docs:
  - titre: "Javadoc – File"
    url: https://docs.oracle.com/javase/8/docs/api/java/io/File.html
defis:
  - affirmation: "`@TempDir` fournit un dossier temporaire à un test."
    reponse: vrai
    explication: "JUnit le supprime après usage."
    phrase: "`@TempDir` fournit un dossier temporaire et le nettoie."
  - affirmation: "`new File(\"note.txt\")` crée le fichier sur le disque."
    reponse: faux
    explication: "Il ne fait que désigner un chemin."
    phrase: "Croire que `new File(...)` crée le fichier : il ne fait que désigner un chemin."
---

## Définition

Un file, ou fichier, est **une suite de données enregistrée sous un nom** sur le disque. Le code, les tests et les bilans sont rangés dans des fichiers.

## Analogie

Une feuille dans un classeur : un titre pour la retrouver, un contenu dedans.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;
import java.io.File;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
class FichierTest {
    @Test void creeLeFichier(@TempDir File dir) throws Exception {
        File f = new File(dir, "note.txt");
        assertTrue(f.createNewFile()); // écrit sur le disque, dans un dossier jetable
    }
}
```

## Pièges courants

- Croire que `new File(...)` crée le fichier : il ne fait que désigner un chemin.
- Écrire dans un dossier réel pendant un test au lieu d'un dossier temporaire.

## À retenir

- Un objet `File` représente un chemin.
- `@TempDir` fournit un dossier temporaire et le nettoie.
