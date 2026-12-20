---
mot: REQUEST
titre: Request
niveau: 2
voir_aussi: [SCOPE, SINGLETON, PROTOTYPE]
docs:
  - titre: Spring Framework – Request, Session, Application, and WebSocket Scopes
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html#beans-factory-scopes-request-session-application-websocket
defis:
  - affirmation: "Un bean de scope request est partagé entre toutes les requêtes HTTP."
    reponse: faux
    explication: "Il est créé pour une requête et jeté ensuite."
    phrase: "L'injecter tel quel dans un singleton : durées de vie différentes, il faut un proxy."
  - affirmation: "Un bean de scope request n'existe que dans une application web."
    reponse: vrai
    explication: "Il suit la requête HTTP."
    phrase: "Un bean par requête HTTP."
---

## Définition

Le scope **request** crée **un bean par requête HTTP** et le détruit à la fin de la réponse. Il n'existe que dans une application web.

## Analogie

Un ticket de caisse : il naît à l'achat et ne sert qu'à cet achat.

## En Java

```java
@Component
@RequestScope                      // neuf à chaque requête HTTP
class ContexteAppel { String utilisateur; }
```

## Pièges courants

- L'injecter tel quel dans un singleton : durées de vie différentes, il faut un proxy.
- L'utiliser hors d'une requête (au démarrage, dans une tâche planifiée) : il n'existe pas.

## À retenir

- Un bean par requête HTTP.
- Disponible seulement dans une application web.
