---
mot: CORS
titre: CORS
niveau: 2
voir_aussi: [HEADER, ENDPOINT, JSON]
docs:
  - titre: Spring Framework – CORS
    url: https://docs.spring.io/spring-framework/reference/web/webmvc-cors.html
defis:
  - affirmation: "CORS protège le serveur contre les clients malveillants."
    reponse: faux
    explication: "C'est le navigateur qui bloque, pour protéger l'utilisateur."
    phrase: "Autoriser toutes les origines (`*`) en production : n'importe quel site peut appeler l'API."
  - affirmation: "Un appel `curl` n'est jamais bloqué par CORS."
    reponse: vrai
    explication: "Le blocage est une règle du navigateur."
    phrase: "Une règle du navigateur, pas du serveur."
---

## Définition

**CORS** est une **règle du navigateur** : une page ne peut appeler une autre origine (domaine, port) que si le serveur l'y autorise par un en-tête. Spring l'active avec `@CrossOrigin` ou une configuration.

## Analogie

Un videur qui vérifie sur une liste d'invités si l'on peut passer d'un salon à un autre.

## En Java

```java
@CrossOrigin(origins = "https://exemple.fr")     // autorise ce site
@GetMapping("/chats")
List<Chat> liste() { return service.tous(); }
```

## Pièges courants

- Autoriser toutes les origines (`*`) en production : n'importe quel site peut appeler l'API.
- Chercher l'erreur côté serveur alors que le navigateur a refusé la réponse.

## À retenir

- Une règle du navigateur, pas du serveur.
- Le serveur autorise des origines précises.
