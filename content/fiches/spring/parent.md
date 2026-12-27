---
mot: PARENT
titre: "Parent POM"
niveau: 1
voir_aussi: ["POM", "GRAPH"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un projet Maven ne peut déclarer qu'un seul parent."
    reponse: vrai
    explication: "Maven n'autorise qu'un seul parent dans le POM."
    phrase: "Le parent partage les versions"
  - affirmation: "Le parent Maven contient le code Java de chaque module."
    reponse: faux
    explication: "Il porte la configuration, pas le code applicatif."
    phrase: "Un parent Maven ajoute du code Java"
---

## Définition

Projet Maven **amont** dont les modules héritent de la configuration et des versions communes.

## Analogie

Comme une charte graphique commune que chaque document d'une entreprise reprend.

## En pratique

```xml
<parent>
  <!-- hérite des versions communes -->
  <artifactId>spring-boot-starter-parent</artifactId>
</parent>
```

## Pièges courants

- Un parent Maven ajoute du code Java
- On ne peut avoir qu'un seul parent par projet

## À retenir

- Le parent partage les versions
- Les modules enfants héritent
