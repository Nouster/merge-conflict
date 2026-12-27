---
mot: PURE
titre: "Fonction pure"
niveau: 3
voir_aussi: [IMMUTABLE, LAMBDA]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Une fonction pure ne modifie aucun état."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Sans effet de bord."
  - affirmation: "`Math.random()` est pure."
    reponse: faux
    explication: "Son résultat change à chaque appel."
    phrase: "Lire l'horloge ou un champ modifiable dans une fonction dite pure."
---

## Définition

Une fonction pure **renvoie toujours le même résultat pour les mêmes entrées** et ne modifie rien.

## Analogie

Une calculatrice : mêmes touches, même résultat.

## En Java

```java
class M { static int carre(int n) { return n * n; } }
```

## Pièges courants

- Lire l'horloge ou un champ modifiable dans une fonction dite pure.
- Modifier un argument reçu.

## À retenir

- Sans effet de bord.
- Facile à tester.
