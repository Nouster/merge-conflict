---
mot: APPLICATION
titre: Application
niveau: 1
voir_aussi: [SPRINGBOOT, CONTEXTE, ANNOTATION]
docs:
  - titre: Spring Boot – SpringApplication
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html
defis:
  - affirmation: "Une application Spring Boot a besoin d'un fichier XML pour démarrer."
    reponse: faux
    explication: "Une classe avec `main` et une annotation suffisent."
    phrase: "Chercher un fichier XML de démarrage : l'annotation et `main` remplacent tout."
  - affirmation: "Une application Boot démarre depuis une classe contenant `main`."
    reponse: vrai
    explication: "Elle appelle `SpringApplication.run`."
    phrase: "Une **application** Spring Boot est un **programme Java complet** qui démarre depuis une classe avec `main`, annotée `@SpringBootApplication`. Cette classe lance le conteneur et le serveur."
---

## Définition

Une **application** Spring Boot est un **programme Java complet** qui démarre depuis une classe avec `main`, annotée `@SpringBootApplication`. Cette classe lance le conteneur et le serveur.

## Analogie

Le bouton de démarrage d'une voiture : un geste, et tout le reste se met en route.

## En Java

```java
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

## Pièges courants

- Chercher un fichier XML de démarrage : l'annotation et `main` remplacent tout.
- Placer la classe de départ trop haut ou trop bas dans les paquets : le scan manquera des classes.

## À retenir

- Une classe, un `main`, une annotation.
- Elle démarre le conteneur, puis le serveur.
