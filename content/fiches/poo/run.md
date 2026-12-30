---
mot: RUN
titre: "Exécuter (run)"
niveau: 1
voir_aussi: [JVM, COMPILE]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "La commande `java` exécute un programme."
    reponse: vrai
    explication: "Elle démarre la JVM."
    phrase: "`javac` compile, `java` exécute."
  - affirmation: "Compiler un programme l'exécute."
    reponse: faux
    explication: "La compilation produit seulement le bytecode."
    phrase: "Modifier le code et relancer l'ancien fichier compilé."
---

## Définition

Exécuter un programme, c'est **le faire tourner** : la JVM charge le bytecode et appelle `main`. `run` est aussi la **méthode de `Runnable`** qui contient une tâche : `Thread.start` la lance dans un nouveau fil, un appel direct reste dans le fil courant.

## Analogie

Appuyer sur lecture après avoir enregistré.

## En Java

```java
class App {
  public static void main(String[] args) {
    System.out.println("En marche"); // exécuté au lancement
  }
}
```

## Pièges courants

- Modifier le code et relancer l'ancien fichier compilé.
- Confondre compiler (traduire) et exécuter (lancer).

## À retenir

- `javac` compile, `java` exécute.
- L'IDE fait les deux d'un clic.
