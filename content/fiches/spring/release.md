---
mot: RELEASE
titre: "Release"
niveau: 1
voir_aussi: ["CENTRAL", "MYSQL"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une release ne change pas une fois publiée."
    reponse: vrai
    explication: "Son numéro désigne un contenu stable."
    phrase: "Version figée"
  - affirmation: "Une release peut être réécrite sans nouveau numéro."
    reponse: faux
    explication: "Un numéro publié ne doit pas changer."
    phrase: "Republier avec le même numéro : personne ne sait quelle version il utilise."
---

## Définition

Une **release** est une version publiée et figée d'une bibliothèque, identifiée par son numéro.

## Analogie

Comme une édition imprimée d'un livre : le texte ne change plus.

## En pratique

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
  <version>3.3.0</version> <!-- version publiée, figée -->
</dependency>
```

## Pièges courants

- Republier avec le même numéro : personne ne sait quelle version il utilise.
- La confondre avec un `SNAPSHOT` : celui-ci est encore en développement.

## À retenir

- Version figée
- Opposée à SNAPSHOT
