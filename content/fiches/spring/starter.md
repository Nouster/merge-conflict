---
mot: STARTER
titre: Starter Spring Boot
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Starter Spring Boot
  url: https://docs.spring.io/spring-boot/reference/using/build-systems.html
defis:
- affirmation: Un starter ajoute un ensemble cohérent de bibliothèques.
  reponse: vrai
  explication: Les versions des dépendances courantes sont gérées par Boot.
  phrase: Les versions des dépendances courantes sont gérées par Boot.
- affirmation: Il faut fixer à la main la version de chaque bibliothèque gérée par Boot.
  reponse: faux
  explication: Laisser le BOM de Boot la choisir.
  phrase: 'Fixer la version de chaque bibliothèque gérée : laisser le BOM de Boot la choisir.'
---

## Définition

Un starter est **une dépendance qui regroupe tout le nécessaire pour un usage**. Il évite de choisir et d'accorder les versions une par une.

## Analogie

Un kit de peinture complet au lieu d'acheter pinceaux et couleurs séparément.

## En pratique

```text
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId> <!-- tout le web en une ligne -->
</dependency>
```

## Pièges courants

- Fixer la version de chaque bibliothèque gérée : laisser le BOM de Boot la choisir.
- Croire qu'un starter contient du code métier : il rassemble surtout des dépendances.

## À retenir

- Les versions des dépendances courantes sont gérées par Boot.
- Le BOM de Boot accorde les versions.
