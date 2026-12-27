---
mot: JAVA
titre: "Java"
niveau: 2
voir_aussi: ["CONSOLE", "MAP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Spring Boot 3 requiert au minimum Java 17."
    reponse: vrai
    explication: "Les versions antérieures ne sont plus prises en charge."
    phrase: "Spring Boot 3 demande Java 17 ou plus."
  - affirmation: "Spring fonctionne sans machine virtuelle Java."
    reponse: faux
    explication: "Il tourne sur la JVM, comme tout programme Java."
    phrase: "Spring Boot 3 ne fonctionne pas avec les anciennes versions de Java."
---

## Définition

Langage orienté objet exécuté par une **JVM**, sur lequel repose tout l'écosystème Spring.

## Analogie

Comme une langue commune qui permet à des équipes de se comprendre partout.

## En pratique

```bash
java -version # vérifie la version installée de la JVM
```

## Pièges courants

- Spring Boot 3 ne fonctionne pas avec les anciennes versions de Java.
- Le code compilé reste de l'octet-code, pas du binaire natif.

## À retenir

- Spring Boot 3 demande Java 17 ou plus.
- Maven et Gradle compilent le code Java.
