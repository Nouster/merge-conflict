---
mot: CREATE
titre: "Create"
niveau: 1
voir_aussi: [READ, UPDATE, DELETE]
docs:
  - titre: "Javadoc – Files"
    url: https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Files.html
defis:
  - affirmation: "Un test doit nettoyer les données qu'il a ajoutées."
    reponse: vrai
    explication: "Sinon les tests suivants en héritent."
    phrase: "Nettoyer ce que le test a ajouté."
  - affirmation: "Un identifiant créé a toujours la même valeur."
    reponse: faux
    explication: "Il est souvent généré à chaque fois."
    phrase: "Supposer qu'un identifiant créé aura toujours la même valeur."
---

## Définition

Create, ou créer, c'est **ajouter une donnée qui n'existait pas**. C'est le C de CRUD, et un test vérifie qu'elle existe bien après l'opération.

## Analogie

Ouvrir une nouvelle fiche à l'accueil d'un club : elle n'existait pas avant.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;
import java.nio.file.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
class CreationTest {
    @Test void creeUnDossier(@TempDir Path dir) throws Exception {
        Path cree = Files.createDirectory(dir.resolve("logs")); // création
        assertTrue(Files.isDirectory(cree));
    }
}
```

## Pièges courants

- Laisser après le test les données créées.
- Supposer qu'un identifiant créé aura toujours la même valeur.

## À retenir

- Vérifier que la donnée existe ensuite.
- Nettoyer ce que le test a ajouté.
