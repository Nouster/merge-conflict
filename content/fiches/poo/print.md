---
mot: PRINT
titre: "Méthode print"
niveau: 3
voir_aussi: [CONSOLE, STRING]
docs:
  - titre: "The Java Tutorials – I/O from the Command Line"
    url: https://docs.oracle.com/javase/tutorial/essential/io/cl.html
defis:
  - affirmation: "`System.out.print` n'ajoute pas de saut de ligne."
    reponse: vrai
    explication: "C'est la différence avec `println`."
    phrase: "`print` reste sur la ligne."
  - affirmation: "`print` et `println` sont identiques."
    reponse: faux
    explication: "Seul `println` termine la ligne."
    phrase: "Attendre un retour à la ligne après `print`."
---

## Définition

`print` **affiche un texte sans retour à la ligne**. `println` ajoute le retour.

## Analogie

Écrire à la main : `print` ne passe pas à la ligne, `println` oui.

## En Java

```java
class Exemple {
  void exemple() {
    System.out.print("A");
    System.out.print("B"); // affiche AB
  }
}
```

## Pièges courants

- Attendre un retour à la ligne après `print`.
- Afficher un objet sans `toString()` redéfini et lire un code illisible.

## À retenir

- `print` reste sur la ligne.
- `println` passe à la suivante.
