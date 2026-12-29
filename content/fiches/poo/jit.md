---
mot: JIT
titre: "Compilation à la volée (JIT)"
niveau: 1
voir_aussi: [JVM, BYTECODE]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Le JIT travaille pendant l'exécution."
    reponse: vrai
    explication: "C'est le sens de « à la volée »."
    phrase: "Il agit à l'exécution."
  - affirmation: "`javac` produit directement du code machine avec le JIT."
    reponse: faux
    explication: "`javac` produit du bytecode."
    phrase: "Mesurer une performance avant que le code soit compilé."
---

## Définition

Le JIT **traduit le code chaud en code machine pendant l'exécution**.

## Analogie

Un musicien qui mémorise les passages les plus joués.

## En pratique

```bash
java -XX:+PrintCompilation Main
```

## Pièges courants

- Mesurer une performance avant que le code soit compilé.
- Croire que le JIT agit à la compilation par `javac`.

## À retenir

- Il agit à l'exécution.
- Il cible le code fréquent.
