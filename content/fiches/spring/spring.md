---
mot: SPRING
titre: Spring
niveau: 1
voir_aussi: [SPRINGBOOT, BEAN, CONTEXTE]
docs:
  - titre: Spring Framework
    url: https://spring.io/projects/spring-framework
defis:
  - affirmation: "Spring est un langage de programmation."
    reponse: faux
    explication: "C'est un framework Java : on écrit en Java."
    phrase: "Confondre Spring et Spring Boot : Boot configure Spring à ta place, il ne le remplace pas."
  - affirmation: "Spring crée les objets de l'application et les relie entre eux."
    reponse: vrai
    explication: "C'est le rôle de son conteneur."
    phrase: "**Spring** est un **framework Java** dont le cœur est un conteneur : il crée les objets de l'application et les relie entre eux. Autour, il propose le web, les données, la sécurité."
---

## Définition

**Spring** est un **framework Java** dont le cœur est un conteneur : il crée les objets de l'application et les relie entre eux. Autour, il propose le web, les données, la sécurité.

## Analogie

Un chef d'orchestre : il ne joue pas d'instrument, il fait entrer chacun au bon moment.

## En Java

```java
@Component
class Horloge { }                // Spring la crée au démarrage

@Component
class Alarme {
    Alarme(Horloge h) { }        // et la fournit ici
}
```

## Pièges courants

- Confondre Spring et Spring Boot : Boot configure Spring à ta place, il ne le remplace pas.
- Croire qu'il faut un autre langage : tout s'écrit en Java.

## À retenir

- Un framework Java construit autour d'un conteneur d'objets.
- Spring Boot s'y ajoute pour démarrer vite.
