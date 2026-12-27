---
mot: JAVA
titre: "Java"
niveau: 1
voir_aussi: [JVM, JDK, BYTECODE]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Java est typé statiquement."
    reponse: vrai
    explication: "Les types sont vérifiés à la compilation."
    phrase: "Compilé en bytecode."
  - affirmation: "JavaScript est la version web de Java."
    reponse: faux
    explication: "Seul le nom se ressemble."
    phrase: "Confondre Java et JavaScript : ce sont deux langages différents."
---

## Définition

Java est un **langage orienté objet à typage statique**, compilé en bytecode puis exécuté par la JVM.

## Analogie

Une prise universelle : le même appareil marche avec l'adaptateur de chaque pays.

## En Java

```java
class Salut {
  public static void main(String[] args) {
    System.out.println("Java"); // tout code vit dans un type
  }
}
```

## Pièges courants

- Confondre Java et JavaScript : ce sont deux langages différents.
- Croire que Java n'a besoin de rien pour s'exécuter : il faut une JVM.

## À retenir

- Compilé en bytecode.
- Portable grâce à la JVM.
