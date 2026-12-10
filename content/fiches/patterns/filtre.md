---
mot: FILTRE
titre: Flux filtrant
niveau: 2
voir_aussi: [DECORATEUR, CHAINE, INTERCEPTEUR]
docs:
  - titre: Documentation Java – FilterInputStream
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/FilterInputStream.html
defis:
  - affirmation: "`BufferedReader` remplace le `FileReader` qu'il enveloppe."
    reponse: faux
    explication: "Il l'enveloppe et ajoute un tampon."
    phrase: "Un filtre Java enveloppe un flux : c'est un décorateur."
  - affirmation: "Les filtres des servlets Java forment une chaîne de responsabilité."
    reponse: vrai
    explication: "Chacun traite la requête puis la passe au suivant."
    phrase: "Les filtres des servlets forment une chaîne de responsabilité."
---

## Définition

En Java, un **filtre** est un objet qui **enveloppe** un flux pour le transformer : `BufferedReader` autour de `FileReader` ajoute un tampon. Ce sont des décorateurs. Les **filtres des servlets**, eux, forment une **chaîne** que traverse chaque requête.

## Analogie

Le filtre d'une cafetière : l'eau passe à travers, et ressort transformée.

## En Java

```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

class Lecture {
    static long compterLignes(String chemin) throws IOException {
        // BufferedReader est un filtre autour de FileReader : il ajoute un tampon et readLine()
        try (BufferedReader r = new BufferedReader(new FileReader(chemin))) {
            return r.lines().count();
        }
    }
}
```

## Pièges courants

- Croire qu'un filtre remplace le flux qu'il enveloppe : il l'utilise.
- Fermer le flux intérieur au lieu du filtre extérieur.

## À retenir

- Un filtre Java enveloppe un flux : c'est un décorateur.
- Les filtres des servlets forment une chaîne de responsabilité.
