---
mot: "JVM"
titre: "JVM"
niveau: 1
voir_aussi: ["BYTECODE", "JDK", "COMPILATEUR", "PORTABILITE"]
docs:
  - titre: Spécification de la machine virtuelle Java
    url: https://docs.oracle.com/javase/specs/jvms/se21/html/index.html
defis:
  - affirmation: "Il faut recompiler un programme Java pour chaque système d'exploitation."
    reponse: faux
    explication: "On le compile une fois ; chaque système a sa JVM."
    phrase: "Recompiler pour chaque système : on compile une fois, c'est la JVM qui s'adapte."
  - affirmation: "D'autres langages que Java tournent sur la JVM."
    reponse: vrai
    explication: "Par exemple Kotlin, Scala ou Groovy."
    phrase: "Une JVM par système, un seul programme compilé."
---

## Définition

La **JVM** (Java Virtual Machine) est le programme qui **exécute le bytecode** des fichiers `.class`. Il en existe une pour chaque système : le même code Java tourne donc partout.

## Analogie

Un interprète de conférence : le discours est le même, chaque salle a son interprète local.

## En pratique

```bash
javac Chat.java    # produit Chat.class (bytecode)
java Chat          # la JVM exécute Chat.class
```

## Pièges courants

- Recompiler pour chaque système : on compile une fois, c'est la JVM qui s'adapte.
- Confondre JVM et JDK : la JVM exécute, le JDK contient en plus le compilateur et les outils.

## À retenir

- Exécute le bytecode.
- Une JVM par système, un seul programme compilé.
