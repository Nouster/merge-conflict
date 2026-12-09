---
mot: "JDK"
titre: "JDK"
niveau: 1
voir_aussi: ["JVM", "COMPILATEUR", "JAVADOC"]
docs:
  - titre: Documentation Java – Installation du JDK
    url: https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html
defis:
  - affirmation: "Pour compiler un programme Java, il suffit d'installer l'environnement d'exécution."
    reponse: faux
    explication: "Il faut le JDK, qui contient le compilateur."
    phrase: "Installer seulement un environnement d'exécution, puis chercher `javac` : il n'y est pas."
  - affirmation: "`javac` fait partie du JDK."
    reponse: vrai
    explication: "Comme `java`, `jar` et `javadoc`."
    phrase: "Compilateur, JVM et outils."
---

## Définition

Le **JDK** (Java Development Kit) est le **kit du développeur** : il contient le compilateur `javac`, la machine virtuelle et les outils (`jar`, `javadoc`). Pour seulement exécuter, une JVM suffit ; pour développer, il faut le JDK.

## Analogie

La boîte à outils complète d'un menuisier, quand l'environnement d'exécution n'est que le mode d'emploi.

## En pratique

```bash
java -version
javac -version
```

## Pièges courants

- Installer seulement un environnement d'exécution, puis chercher `javac` : il n'y est pas.
- Mélanger les versions : `java` et `javac` doivent venir du même JDK.

## À retenir

- Compilateur, JVM et outils.
- Il faut le JDK pour développer.
