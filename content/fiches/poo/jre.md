---
mot: JRE
titre: "JRE"
niveau: 1
voir_aussi: [JVM, JDK]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Le JRE ne contient pas `javac`."
    reponse: vrai
    explication: "Il sert à exécuter."
    phrase: "JRE = JVM + bibliothèques."
  - affirmation: "Le JRE suffit pour compiler."
    reponse: faux
    explication: "Il faut le JDK."
    phrase: "Installer un simple environnement d'exécution pour développer."
---

## Définition

Le JRE est **ce qu'il faut pour exécuter** un programme Java : la JVM et les bibliothèques standard.

## Analogie

Un lecteur de DVD : il joue les disques, mais n'en grave pas.

## En Java

```java
// Sur un poste qui n'exécute que : java -jar app.jar
class Demo { }
```

## Pièges courants

- Installer un simple environnement d'exécution pour développer.
- Croire qu'Oracle distribue encore un JRE séparé : ce n'est plus le cas depuis Java 11.

## À retenir

- JRE = JVM + bibliothèques.
- Le JDK ajoute les outils.
