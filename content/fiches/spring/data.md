---
mot: DATA
titre: "Data"
niveau: 1
voir_aussi: ["PERSIST", "PAYLOAD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Spring Data simplifie l'accès aux bases de données relationnelles."
    reponse: vrai
    explication: "Il fournit des repositories prêts à l'emploi."
    phrase: "Les données sont brutes"
  - affirmation: "Spring Data remplace le besoin d'une base de données."
    reponse: faux
    explication: "Il permet d'accéder à une base, sans la remplacer."
    phrase: "Les données sont toujours des fichiers texte"
---

## Définition

Ensemble d'**informations** brutes. Spring fournit un module dédié pour accéder aux bases de données.

## Analogie

Comme les ingrédients rangés dans un frigo avant d'être cuisinés.

## En Java

```java
public interface ChatRepository extends JpaRepository<Chat, Long> {
    // méthodes CRUD fournies par Spring
}
```

## Pièges courants

- Les données sont toujours des fichiers texte
- Spring Data remplace toute base

## À retenir

- Les données sont brutes
- Spring Data simplifie l'accès
