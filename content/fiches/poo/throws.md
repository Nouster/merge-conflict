---
mot: THROWS
titre: throws
niveau: 2
voir_aussi: [THROW, CHECKED, EXCEPTION, SIGNATURE]
docs:
  - titre: The Java Tutorials – Spécifier les exceptions lancées
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/declaring.html
defis:
  - affirmation: "`throws` lance l'exception dans le corps de la méthode."
    reponse: faux
    explication: "Il ne fait que l'annoncer dans la signature : c'est `throw` qui lance."
    phrase: "Mettre `throws Exception` partout : on cache ce qui peut vraiment échouer."
  - affirmation: "Une exception vérifiée doit être attrapée ou déclarée avec `throws`."
    reponse: vrai
    explication: "C'est la règle « catch or specify » du compilateur."
    phrase: "Il se place dans la signature."
---

## Définition

**`throws`** apparaît dans la **signature** d'une méthode et **annonce** les exceptions qu'elle peut laisser **remonter** à l'appelant. Pour les exceptions **vérifiées**, il est obligatoire.

## Analogie

La notice d'un médicament : elle prévient des effets possibles avant l'utilisation.

## En Java

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

class Lecteur {
    String lire(Path chemin) throws IOException {   // l'appelant doit gérer
        return Files.readString(chemin);
    }
}
```

## Pièges courants

- Mettre `throws Exception` partout : on cache ce qui peut vraiment échouer.
- Oublier de gérer l'appel : le compilateur le refuse pour une exception vérifiée.

## À retenir

- Il se place dans la signature.
- Il oblige l'appelant à attraper ou à déclarer à son tour.
