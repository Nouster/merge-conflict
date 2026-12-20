---
mot: DTO
titre: DTO
niveau: 2
voir_aussi: [ENTITY, JSON, CONTROLLER]
docs:
  - titre: Spring Framework – Data Binding
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/requestbody.html
defis:
  - affirmation: "Un DTO est une table de la base de données."
    reponse: faux
    explication: "C'est un simple objet de transfert, distinct de l'entité."
    phrase: "Renvoyer directement l'entité : champs sensibles exposés et API liée à la base."
  - affirmation: "Un DTO limite ce que l'API expose aux champs voulus."
    reponse: vrai
    explication: "Il évite de montrer toute l'entité."
    phrase: "Un objet pour l'échange, distinct de l'entité."
---

## Définition

Un **DTO** (Data Transfer Object) est un **objet réduit à ce qu'on échange avec le client**. Il se distingue de l'entité JPA : l'API peut évoluer sans toucher à la base, et inversement.

## Analogie

Un formulaire de commande : il contient les champs utiles au client, pas tout le dossier interne de l'entreprise.

## En Java

```java
record ChatReponse(String nom, int age) { }     // ce que le client voit

class ChatApi {
    @GetMapping("/chats/{id}")
    ChatReponse lit(@PathVariable long id) { return service.lit(id); }
}
```

## Pièges courants

- Renvoyer directement l'entité : champs sensibles exposés et API liée à la base.
- Dupliquer tous les champs « au cas où » : le DTO n'apporte plus rien.

## À retenir

- Un objet pour l'échange, distinct de l'entité.
- L'API et la base peuvent évoluer séparément.
