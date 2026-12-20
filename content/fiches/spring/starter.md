---
mot: STARTER
titre: Starter
niveau: 1
voir_aussi: [MAVEN, INITIALIZR, SPRINGBOOT]
docs:
  - titre: Spring Boot – Starters
    url: https://docs.spring.io/spring-boot/reference/using/build-systems.html
defis:
  - affirmation: "Un starter contient lui-même le code du serveur web."
    reponse: faux
    explication: "Il n'est qu'un lot de dépendances : le code reste dans les bibliothèques qu'il tire."
    phrase: "Croire qu'un starter contient du code : c'est seulement un lot de dépendances."
  - affirmation: "Un seul starter peut ajouter Spring MVC, JSON et un serveur."
    reponse: vrai
    explication: "C'est son rôle : un nom, un lot cohérent."
    phrase: "Une ligne ajoutée = tout un lot cohérent."
---

## Définition

Un **starter** est une **dépendance Maven qui en rassemble plusieurs**, choisies pour bien fonctionner ensemble. Pour le web, on ajoute `spring-boot-starter-web` et on obtient MVC, JSON et un serveur d'un coup.

## Analogie

Une formule au restaurant : on commande un seul nom et le plateau arrive avec entrée, plat et dessert.

## En pratique

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## Pièges courants

- Croire qu'un starter contient du code : c'est seulement un lot de dépendances.
- Lister à la main chaque bibliothèque avec sa version : le starter évite les versions incompatibles.

## À retenir

- Un nom `spring-boot-starter-…` par besoin.
- Une ligne ajoutée = tout un lot cohérent.
