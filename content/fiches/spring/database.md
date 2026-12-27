---
mot: DATABASE
titre: "Base de données"
niveau: 1
voir_aussi: ["QUERY", "SERVER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Une base relationnelle stocke ses données dans des tables liées."
    reponse: vrai
    explication: "Les tables sont liées par des clés."
    phrase: "Une base structure les données"
  - affirmation: "Une base de données relationnelle ne peut pas être interrogée en SQL."
    reponse: faux
    explication: "Le SQL est justement son langage d'interrogation."
    phrase: "Une base est un fichier texte"
---

## Définition

Ensemble structuré de données, interrogé par des requêtes, souvent avec **SQL**.

## Analogie

Comme un classeur organisé de fiches qu'on consulte par critère.

## En pratique

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/chats
```

## Pièges courants

- Une base est un fichier texte
- Une base n'a pas de tables

## À retenir

- Une base structure les données
- On la relie par une URL
