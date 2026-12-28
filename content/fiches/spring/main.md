---
mot: MAIN
titre: "Méthode main"
niveau: 1
voir_aussi: ["APP", "STATIC"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "En Java classique, la méthode main reçoit un tableau de String en paramètre."
    reponse: vrai
    explication: "Sa signature standard est public static void main(String[] args)."
    phrase: "main est le point d'entrée"
  - affirmation: "La JVM peut démarrer un programme sans méthode main."
    reponse: faux
    explication: "La JVM cherche une méthode main pour démarrer un programme classique."
    phrase: "La renommer : Java cherche une méthode nommée `main`."
---

## Définition

Méthode **statique** qui sert de point d'entrée à l'exécution d'un programme Java.

## Analogie

Comme la porte d'entrée d'une maison : c'est par là que tout commence.

## En Java

```java
public static void main(String[] args) {
    System.out.println("Bonjour"); // première instruction
}
```

## Pièges courants

- La renommer : Java cherche une méthode nommée `main`.
- Oublier `static` : la plupart des versions de Java ne la trouvent pas.

## À retenir

- main est le point d'entrée
- Sa signature est fixée
