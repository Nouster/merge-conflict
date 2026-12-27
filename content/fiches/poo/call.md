---
mot: CALL
titre: "Appel de méthode"
niveau: 1
voir_aussi: [METHOD, PARAMETER, RETURN]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un appel exécute le corps de la méthode."
    reponse: vrai
    explication: "Puis l'exécution reprend après."
    phrase: "Nom, parenthèses, arguments."
  - affirmation: "Déclarer une méthode l'exécute."
    reponse: faux
    explication: "Il faut l'appeler."
    phrase: "Écrire le nom sans parenthèses."
---

## Définition

Appeler une méthode, c'est **demander son exécution** avec des arguments, puis reprendre ensuite.

## Analogie

Passer un coup de fil, attendre la réponse, raccrocher.

## En Java

```java
class Exemple {
  void exemple() {
    int plusGrand = Math.max(3, 7); // appel avec deux arguments
  }
}
```

## Pièges courants

- Écrire le nom sans parenthèses.
- Appeler une méthode sur une référence `null`.

## À retenir

- Nom, parenthèses, arguments.
- Le résultat revient à l'appelant.
