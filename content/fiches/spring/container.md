---
mot: CONTAINER
titre: "Conteneur Spring (ApplicationContext)"
niveau: 2
voir_aussi: ["BOOT", "LIFECYCLE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "ApplicationContext représente le conteneur Spring."
    reponse: vrai
    explication: "C'est l'interface qui donne accès aux beans."
    phrase: "Gère les beans"
  - affirmation: "Le conteneur crée les objets en dehors de Spring."
    reponse: faux
    explication: "C'est Spring qui les crée et les relie."
    phrase: "Le conteneur est une base de données."
---

## Définition

Le **conteneur** Spring crée, configure et relie les beans de l'application, via l'`ApplicationContext`.

## Analogie

Comme un chef d'orchestre qui sait quel musicien jouer, quand et avec qui.

## En Java

```java
public class Demo {
    public static void main(String[] args) {
        ApplicationContext ctx = SpringApplication.run(Demo.class, args); // crée le conteneur
    }
}
```

## Pièges courants

- Le conteneur est une base de données.
- Le conteneur n'existe que dans les tests.

## À retenir

- Gère les beans
- ApplicationContext en est l'interface
