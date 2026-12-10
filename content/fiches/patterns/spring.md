---
mot: SPRING
titre: Spring
niveau: 3
voir_aussi: [INJECTION, BEAN, IOC]
docs:
  - titre: Spring Framework – Documentation
    url: https://docs.spring.io/spring-framework/reference/
defis:
  - affirmation: "Spring est un langage de programmation."
    reponse: faux
    explication: "C'est un framework Java."
    phrase: "Spring est un framework Java, pas un langage."
  - affirmation: "Le cœur de Spring est un conteneur d'injection de dépendances."
    reponse: vrai
    explication: "Il crée les beans et les relie."
    phrase: "Le cœur de Spring est un conteneur d'injection de dépendances."
---

## Définition

**Spring** est le **framework Java** le plus utilisé pour les applications d'entreprise. Son cœur est un **conteneur IoC** : il crée les objets (les beans), les relie par injection de dépendances et gère leur cycle de vie. Spring Boot le rend rapide à démarrer.

## Analogie

Le régisseur d'un théâtre : il installe le décor et fait entrer chaque acteur au bon moment.

## En Java

```java
// Avec Spring Boot, ces classes seraient annotées @Service et @RestController ;
// le conteneur les crée et passe le service au contrôleur tout seul.
class ServiceSalut {
    String saluer(String nom) { return "Bonjour " + nom; }
}

class ControleurSalut {
    private final ServiceSalut service;
    ControleurSalut(ServiceSalut service) { this.service = service; }   // injecté par Spring
    String get(String nom) { return service.saluer(nom); }
}
```

## Pièges courants

- Croire que l'injection de dépendances exige Spring.
- Mettre des annotations Spring dans le code métier, qui devient lié au framework.

## À retenir

- Spring est un framework Java, pas un langage.
- Le cœur de Spring est un conteneur d'injection de dépendances.
