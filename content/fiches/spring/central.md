---
mot: CENTRAL
titre: "Maven Central"
niveau: 1
voir_aussi: ["RELEASE", "API"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Maven télécharge par défaut les dépendances depuis son dépôt public."
    reponse: vrai
    explication: "C'est le dépôt par défaut de Maven."
    phrase: "Dépôt public par défaut"
  - affirmation: "Maven Central n'héberge que des plugins Gradle."
    reponse: faux
    explication: "Il héberge des bibliothèques Maven."
    phrase: "Croire que chaque projet a le sien : Maven Central est un dépôt public commun."
---

## Définition

**Maven Central** est le dépôt public par défaut où Maven télécharge les bibliothèques déclarées dans le pom.

## Analogie

Comme une grande bibliothèque nationale où l'on emprunte les livres dont on a besoin.

## En pratique

```xml
<dependencies>
  <!-- téléchargée depuis Maven Central -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency>
</dependencies>
```

## Pièges courants

- Croire que chaque projet a le sien : Maven Central est un dépôt public commun.
- Publier soi-même les dépendances : elles y sont déjà, Maven les télécharge.

## À retenir

- Dépôt public par défaut
- Les dépendances s'y trouvent
