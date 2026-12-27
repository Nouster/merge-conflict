---
mot: THROWS
titre: "throws"
niveau: 1
voir_aussi: [CATCH, TRY, ERROR, METHOD]
docs:
  - titre: "Java – La clause throws"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/declaring.html
defis:
  - affirmation: "`throw` lance une exception, `throws` l'annonce."
    reponse: vrai
    explication: "Les deux mots ont des rôles différents."
    phrase: "`throws` annonce, `throw` lance."
  - affirmation: "`throws Exception` partout rend le code plus précis."
    reponse: faux
    explication: "On perd l'information sur ce qui peut arriver."
    phrase: "Écrire `throws Exception` partout : on ne sait plus ce qui peut arriver."
---

## Définition

`throws` est le mot-clé Java qui **annonce les exceptions qu'une méthode peut lancer**. L'appelant doit alors les traiter ou les annoncer à son tour.

## Analogie

Le panneau « chute de pierres possible » : il prévient, il ne fait rien tomber.

## En Java

```java
import java.io.IOException;

class Lecteur {
    void lire() throws IOException { // annonce l'exception possible
        throw new IOException("fichier absent");
    }
}
```

## Pièges courants

- Confondre `throws` (dans la signature) et `throw` (qui lance).
- Écrire `throws Exception` partout : on ne sait plus ce qui peut arriver.

## À retenir

- `throws` annonce, `throw` lance.
- Être précis sur le type d'exception.
