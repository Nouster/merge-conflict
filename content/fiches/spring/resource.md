---
mot: RESOURCE
titre: "Resource (classpath)"
niveau: 3
voir_aussi: ["MIGRATION", "LOGGERS"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "ClassPathResource lit un fichier embarqué dans le classpath."
    reponse: vrai
    explication: "Il est pris dans le jar de l'application."
    phrase: "classpath : lit ce qui est dans le jar"
  - affirmation: "ClassPathResource lit un fichier à un chemin absolu du disque."
    reponse: faux
    explication: "Il cible le classpath, pas un chemin absolu."
    phrase: "Donner un chemin du disque à `ClassPathResource` : elle cherche dans le classpath."
---

## Définition

Abstraction Spring pour lire un fichier du **classpath**, du disque ou d'une URL, avec une seule API. `ClassPathResource` cible le classpath.

## Analogie

Un raccourci vers un fichier, peu importe où il est rangé.

## En Java

```java
public String lire() throws IOException {
    Resource r = new ClassPathResource("app.yml"); // lu dans le jar
    return r.getContentAsString(StandardCharsets.UTF_8);
}
```

## Pièges courants

- Donner un chemin du disque à `ClassPathResource` : elle cherche dans le classpath.
- Lire avec `getFile()` : cela échoue dans un jar, il faut `getInputStream()`.

## À retenir

- classpath : lit ce qui est dans le jar
- Une même API pour fichier, classpath et URL
