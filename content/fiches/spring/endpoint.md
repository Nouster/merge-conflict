---
mot: ENDPOINT
titre: Endpoint
niveau: 1
voir_aussi: [REST, MAPPING, CONTROLLER, ACTUATOR]
docs:
  - titre: Spring Framework – Annotated Controllers
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html
defis:
  - affirmation: "Un endpoint est un serveur complet."
    reponse: faux
    explication: "C'est une URL précise qui répond à une méthode HTTP."
    phrase: "Compter l'URL seule : la même URL en `GET` et en `POST` fait deux endpoints."
  - affirmation: "`GET /chats` et `POST /chats` sont deux endpoints."
    reponse: vrai
    explication: "La méthode HTTP compte autant que l'URL."
    phrase: "URL + méthode HTTP = un endpoint."
---

## Définition

Un **endpoint** est **une adresse précise d'une API**, avec sa méthode HTTP, à laquelle un client envoie un appel : `GET /chats/42`.

## Analogie

Un guichet numéroté dans une administration : un numéro par démarche.

## En Java

```java
@GetMapping("/chats")        // endpoint : GET /chats
List<String> liste() { return List.of("Felix"); }

@PostMapping("/chats")       // endpoint : POST /chats
void cree(@RequestBody String nom) { }
```

## Pièges courants

- Compter l'URL seule : la même URL en `GET` et en `POST` fait deux endpoints.
- Confondre endpoint et contrôleur : un contrôleur en porte plusieurs.

## À retenir

- URL + méthode HTTP = un endpoint.
- Un contrôleur en regroupe plusieurs.
