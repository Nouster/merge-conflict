---
mot: MAPPING
titre: Mapping
niveau: 1
voir_aussi: [CONTROLLER, ENDPOINT, REST]
docs:
  - titre: Spring Framework – Request Mapping
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html
defis:
  - affirmation: "`@GetMapping` répond aussi aux requêtes `POST`."
    reponse: faux
    explication: "Il ne répond qu'à `GET`."
    phrase: "Faire deux méthodes sur la même URL et la même méthode HTTP : Spring refuse de démarrer."
  - affirmation: "`@GetMapping` est un raccourci de `@RequestMapping(method = GET)`."
    reponse: vrai
    explication: "Même effet, écriture plus courte."
    phrase: "Une URL + une méthode HTTP → une méthode Java."
---

## Définition

Le **mapping** est le **lien entre une URL et une méthode Java**. `@GetMapping("/chats")` dit : un `GET` sur `/chats` appelle cette méthode.

## Analogie

L'annuaire d'une entreprise : chaque numéro renvoie vers la bonne personne.

## En Java

```java
@RestController
class ChatApi {
    @GetMapping("/chats")
    String liste() { return "Felix"; }   // GET /chats arrive ici
}
```

## Pièges courants

- Faire deux méthodes sur la même URL et la même méthode HTTP : Spring refuse de démarrer.
- Oublier le `/` initial : l'URL ne correspond pas.

## À retenir

- Une URL + une méthode HTTP → une méthode Java.
- `@GetMapping`, `@PostMapping`…
