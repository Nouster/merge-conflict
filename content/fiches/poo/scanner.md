---
mot: SCANNER
titre: "Scanner"
niveau: 1
voir_aussi: [INPUT, CONSOLE, STRING]
docs:
  - titre: "The Java Tutorials – Scanning"
    url: https://docs.oracle.com/javase/tutorial/essential/io/scanning.html
defis:
  - affirmation: "`Scanner` peut lire depuis `System.in`."
    reponse: vrai
    explication: "`System.in` est le flux du clavier."
    phrase: "Il lit et découpe l'entrée."
  - affirmation: "`nextInt()` consomme aussi le retour à la ligne."
    reponse: faux
    explication: "Il reste dans le tampon pour la lecture suivante."
    phrase: "Enchaîner `nextInt()` puis `nextLine()` : le second lit la fin de la ligne précédente, vide."
---

## Définition

`Scanner` est une classe qui **découpe un texte en mots ou en nombres**, souvent depuis le clavier avec `System.in`.

## Analogie

Un guichetier qui lit votre formulaire case par case.

## En Java

```java
import java.util.Scanner;
class Lecture {
  int age() {
    Scanner sc = new Scanner(System.in);
    return sc.nextInt();
  }
}
```

## Pièges courants

- Enchaîner `nextInt()` puis `nextLine()` : le second lit la fin de la ligne précédente, vide.
- Oublier l'`import java.util.Scanner;`.

## À retenir

- Il lit et découpe l'entrée.
- `nextLine()` lit la ligne entière.
