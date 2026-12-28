---
mot: JACKSON
titre: "Jackson"
niveau: 1
voir_aussi: ["ARTIFACT", "DAO"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Spring Boot utilise Jackson par défaut pour convertir les objets en JSON."
    reponse: vrai
    explication: "Il est inclus dans le starter web."
    phrase: "Jackson convertit en JSON"
  - affirmation: "Jackson ne peut pas convertir un objet Java en JSON."
    reponse: faux
    explication: "C'est justement sa fonction de sérialisation."
    phrase: "Le prendre pour un framework web : il convertit seulement entre Java et JSON."
---

## Définition

Bibliothèque de **sérialisation** JSON, incluse dans le starter web de Spring Boot.

## Analogie

Comme un traducteur qui convertit une fiche papier en message électronique et inversement.

## En Java

```java
@JsonProperty("nom") // clé JSON exposée
private String nomChat;
```

## Pièges courants

- Le prendre pour un framework web : il convertit seulement entre Java et JSON.
- Oublier les getters : le champ n'apparaît pas dans le JSON.

## À retenir

- Jackson convertit en JSON
- Il s'utilise par défaut
