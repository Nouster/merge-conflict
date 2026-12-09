---
mot: "COMPILATEUR"
titre: "Compilateur"
niveau: 1
voir_aussi: ["BYTECODE", "JDK", "JVM"]
docs:
  - titre: Documentation Java – javac
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html
defis:
  - affirmation: "Le compilateur exécute le programme."
    reponse: faux
    explication: "Il le traduit seulement ; c'est la JVM qui l'exécute."
    phrase: "Croire qu'il exécute le programme : il traduit, la JVM exécute."
  - affirmation: "Le compilateur signale du texte affecté à une variable entière."
    reponse: vrai
    explication: "Avant même l'exécution."
    phrase: "Il détecte les erreurs avant l'exécution."
---

## Définition

Le **compilateur** traduit le **code source** (`.java`) en **bytecode** (`.class`) et **signale les erreurs** qu'il trouve : types incompatibles, point-virgule oublié, variable inconnue.

## Analogie

Un correcteur-traducteur : il relit ton texte, refuse les fautes, puis le traduit dans une langue que le lecteur comprend.

## En pratique

```bash
javac Chat.java
# Chat.java:5: error: incompatible types: String cannot be converted to int
```

## Pièges courants

- Croire qu'il exécute le programme : il traduit, la JVM exécute.
- Ignorer ses messages : la première erreur explique souvent les suivantes.

## À retenir

- Source `.java` vers bytecode `.class`.
- Il détecte les erreurs avant l'exécution.
