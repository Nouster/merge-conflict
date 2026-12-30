---
mot: CODE
titre: "Code"
niveau: 1
voir_aussi: [SOURCE, BYTECODE, COMPILE]
docs:
  - titre: "The Java Tutorials – Expressions, Statements, and Blocks"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/expressions.html
defis:
  - affirmation: "`javac` transforme le code source en bytecode."
    reponse: vrai
    explication: "C'est le rôle du compilateur."
    phrase: "Source écrit par l'humain, bytecode lu par la JVM."
  - affirmation: "La JVM exécute directement les fichiers `.java` compilés par rien."
    reponse: faux
    explication: "Elle charge du bytecode produit par le compilateur."
    phrase: "Croire que la machine exécute directement le code source Java."
---

## Définition

Le code est **le texte qui dit à la machine quoi faire**. En Java, on écrit le code source, le compilateur en tire le bytecode.

## Analogie

Une partition : écrite par quelqu'un, jouée par un autre.

## En Java

```java
class Bonjour {
  public static void main(String[] args) {
    System.out.println("Salut"); // du code source
  }
}
```

## Pièges courants

- Croire que la machine exécute directement le code source Java.
- Laisser du code mort « au cas où » : le dépôt garde déjà l'historique.

## À retenir

- Source écrit par l'humain, bytecode lu par la JVM.
- Un code clair se relit vite.
