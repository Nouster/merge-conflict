---
mot: CONSOLE
titre: "Console"
niveau: 1
voir_aussi: [PRINT, SCANNER, INPUT]
docs:
  - titre: "The Java Tutorials – I/O from the Command Line"
    url: https://docs.oracle.com/javase/tutorial/essential/io/cl.html
defis:
  - affirmation: "`System.out` écrit sur la sortie standard."
    reponse: vrai
    explication: "C'est souvent la console."
    phrase: "`System.out` affiche, `System.in` lit."
  - affirmation: "La console garde un historique permanent."
    reponse: faux
    explication: "Son contenu disparaît avec la fenêtre."
    phrase: "Compter sur la console comme journal d'une application en production."
---

## Définition

La console est la **fenêtre texte** où un programme affiche ses messages et lit la saisie.

## Analogie

Un interphone : on écrit, le programme répond.

## En Java

```java
class Exemple {
  void exemple() {
    System.out.println("Ton nom ?"); // vers la console
    System.err.println("Attention"); // flux d'erreur
  }
}
```

## Pièges courants

- Compter sur la console comme journal d'une application en production.
- Croire que `System.console()` renvoie toujours un objet.

## À retenir

- `System.out` affiche, `System.in` lit.
- `System.err` sert aux erreurs.
