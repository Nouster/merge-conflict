---
mot: CONTROLLER
titre: Contrôleur
niveau: 1
voir_aussi: [SERVICE, MAPPING, ENDPOINT, REQUETE]
docs:
  - titre: Spring Framework – Annotated Controllers
    url: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html
defis:
  - affirmation: "Un contrôleur contient la logique métier complète."
    reponse: faux
    explication: "Il reçoit l'appel et délègue au service."
    phrase: "Y mettre toute la logique : elle devient impossible à réutiliser et à tester."
  - affirmation: "`@RestController` est la version qui renvoie directement des données JSON."
    reponse: vrai
    explication: "Plus de vue HTML à produire."
    phrase: "Un contrôleur reçoit, délègue, répond."
---

## Définition

Un **contrôleur** est la classe qui **reçoit les appels HTTP** et renvoie une réponse. Il traduit la requête en appel de service, puis le résultat en réponse.

## Analogie

L'hôtesse d'accueil : elle écoute, oriente et rend la réponse, mais ne règle pas le problème elle-même.

## En Java

```java
@RestController
class ChatApi {
    @GetMapping("/chats")
    List<String> liste() { return List.of("Felix"); }
}
```

## Pièges courants

- Y mettre toute la logique : elle devient impossible à réutiliser et à tester.
- Oublier `@RestController` : l'URL répond 404.

## À retenir

- Un contrôleur reçoit, délègue, répond.
- La logique va dans le service.
