---
mot: COMPILE
titre: "Compiler (compile)"
niveau: 1
voir_aussi: [COMPILER, BYTECODE, RUN]
docs:
  - titre: "The javac Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html
defis:
  - affirmation: "Une erreur de type bloque la compilation."
    reponse: vrai
    explication: "Le compilateur refuse de produire le fichier."
    phrase: "`javac` produit des `.class`."
  - affirmation: "La compilation exécute les tests à elle seule."
    reponse: faux
    explication: "`javac` ne fait que traduire et vérifier."
    phrase: "Confondre erreur de compilation et erreur d'exécution."
---

## Définition

Compiler, c'est **traduire le code source** avant de l'exécuter. Les erreurs de type sortent à ce moment.

## Analogie

Faire relire et traduire un texte avant de le publier.

## En Java

```java
class Ok {
  int double_(int n) { return 2 * n; } // vérifié à la compilation
}
```

## Pièges courants

- Confondre erreur de compilation et erreur d'exécution.
- Ignorer les avertissements du compilateur.

## À retenir

- `javac` produit des `.class`.
- Pas de `.class` si ça échoue.
