---
mot: INPUT
titre: "Entrée (input)"
niveau: 1
voir_aussi: [SCANNER, CONSOLE]
docs:
  - titre: "The Java Tutorials – Scanning"
    url: https://docs.oracle.com/javase/tutorial/essential/io/scanning.html
defis:
  - affirmation: "`System.in` représente l'entrée standard."
    reponse: vrai
    explication: "C'est le flux fourni par Java."
    phrase: "Toute entrée se vérifie."
  - affirmation: "Une saisie utilisateur est toujours valide."
    reponse: faux
    explication: "Elle peut être vide ou mal formée."
    phrase: "Faire confiance à une saisie sans la vérifier."
---

## Définition

L'entrée désigne **les données que reçoit un programme** : clavier, fichier, réseau.

## Analogie

La bouche d'une boîte aux lettres.

## En Java

```java
import java.util.Scanner;
class Saisie {
  String lire() { return new Scanner(System.in).nextLine(); } // entrée clavier
}
```

## Pièges courants

- Faire confiance à une saisie sans la vérifier.
- Supposer que l'utilisateur tape toujours un nombre.

## À retenir

- Toute entrée se vérifie.
- `System.in` est l'entrée standard.
