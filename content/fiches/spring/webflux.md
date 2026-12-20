---
mot: WEBFLUX
titre: WebFlux
niveau: 3
voir_aussi: [MONO, FLUX, VIRTUAL]
docs:
  - titre: Spring Framework – Web on Reactive Stack
    url: https://docs.spring.io/spring-framework/reference/web-reactive.html
defis:
  - affirmation: "WebFlux sert à aller toujours plus vite que Spring MVC."
    reponse: faux
    explication: "Il tient plus de connexions avec peu de threads."
    phrase: "Appeler du code bloquant (JDBC, `sleep`) : le petit nombre de threads se bloque."
  - affirmation: "`spring-boot-starter-webflux` lance Netty par défaut."
    reponse: vrai
    explication: "Pas Tomcat."
    phrase: "Non bloquant, pour peu de threads."
---

## Définition

**WebFlux** est la **pile web réactive** de Spring : non bloquante, elle tient beaucoup de connexions avec peu de threads. Les contrôleurs renvoient des `Mono` ou des `Flux`, et Netty est le serveur par défaut.

## Analogie

Un serveur de restaurant qui prend plusieurs commandes sans attendre le plat : il n'immobilise pas une table par cuisinier.

## En Java

```java
@RestController
class ChatApi {
    @GetMapping("/chats")
    Flux<Chat> liste() { return repo.findAll(); }
}
```

## Pièges courants

- Appeler du code bloquant (JDBC, `sleep`) : le petit nombre de threads se bloque.
- L'adopter sans besoin : le code est plus difficile à lire et à déboguer.

## À retenir

- Non bloquant, pour peu de threads.
- Netty par défaut, `Mono` et `Flux`.
