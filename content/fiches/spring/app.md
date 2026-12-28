---
mot: APP
titre: "Application Spring Boot"
niveau: 1
voir_aussi: ["MAIN", "SETUP"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Une application Spring Boot démarre avec une méthode main."
    reponse: vrai
    explication: "La méthode main est le point d'entrée standard d'un programme Java."
    phrase: "Une seule classe main démarre tout"
  - affirmation: "Spring Boot exige toujours un serveur Tomcat installé à part."
    reponse: faux
    explication: "Tomcat est embarqué par défaut dans le projet."
    phrase: "Chercher un serveur à installer : il est embarqué dans l'application."
---

## Définition

Programme **exécutable** qui démarre un serveur embarqué. Le point d'entrée est une méthode main.

## Analogie

Comme une cuisine qui s'allume d'un seul interrupteur, tout le reste se branche ensuite.

## En Java

```java
public static void main(String[] args) {
    SpringApplication.run(Demo.class, args); // démarrage
}
```

## Pièges courants

- Chercher un serveur à installer : il est embarqué dans l'application.
- Oublier la méthode `main` : rien ne peut démarrer.

## À retenir

- Une seule classe main démarre tout
- Le serveur est embarqué
