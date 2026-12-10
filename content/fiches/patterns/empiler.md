---
mot: EMPILER
titre: Empiler des décorateurs
niveau: 2
voir_aussi: [DECORATEUR, ENVELOPPE, ORDRE]
docs:
  - titre: Refactoring.Guru – Décorateur
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Pour combiner trois options, il faut une sous-classe par combinaison."
    reponse: faux
    explication: "Avec le Décorateur, on empile les options."
    phrase: "On empile les décorateurs au lieu de multiplier les sous-classes."
  - affirmation: "Un décorateur peut envelopper un autre décorateur."
    reponse: vrai
    explication: "Ils ont la même interface."
    phrase: "Un décorateur peut envelopper un autre décorateur."
---

## Définition

Comme un décorateur a la **même interface** que l'objet qu'il entoure, on peut l'**envelopper à son tour** : on **empile** les décorateurs pour combiner les options, sans créer une sous-classe par combinaison.

## Analogie

Des poupées russes : chacune en contient une autre, et de l'extérieur on ne voit que la dernière.

## En Java

```java
import java.io.BufferedOutputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.zip.GZIPOutputStream;

class Sauvegarde {
    static OutputStream ouvrir(String chemin) throws IOException {
        // Trois couches empilées : fichier, puis tampon, puis compression
        return new GZIPOutputStream(new BufferedOutputStream(new FileOutputStream(chemin)));
    }
}
```

## Pièges courants

- Créer une sous-classe pour chaque combinaison d'options.
- Empiler tant de couches qu'on ne sait plus ce que fait l'objet.

## À retenir

- On empile les décorateurs au lieu de multiplier les sous-classes.
- Un décorateur peut envelopper un autre décorateur.
