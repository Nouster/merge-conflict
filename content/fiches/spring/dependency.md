---
mot: DEPENDENCY
titre: "Dependency (Maven)"
niveau: 3
voir_aussi: ["HELM"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Maven télécharge les dépendances déclarées dans le pom.xml."
    reponse: vrai
    explication: "C'est le rôle du gestionnaire de dépendances."
    phrase: "groupId, artifactId, version"
  - affirmation: "Une dépendance doit être copiée à la main dans src/main/java."
    reponse: faux
    explication: "Maven la télécharge depuis un dépôt."
    phrase: "Croire qu'elle est copiée dans le code source : elle est téléchargée et ajoutée au classpath."
---

## Définition

Déclaration d'une **bibliothèque externe** dans le pom.xml, que Maven télécharge pour le projet.

## Analogie

Comme une liste de courses : on note ce qu'il faut, le magasin fournit.

## En pratique

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

## Pièges courants

- Croire qu'elle est copiée dans le code source : elle est téléchargée et ajoutée au classpath.
- Écrire toutes les versions à la main : le parent Spring Boot en gère déjà beaucoup.

## À retenir

- groupId, artifactId, version
- Versions gérées par le parent Spring Boot
