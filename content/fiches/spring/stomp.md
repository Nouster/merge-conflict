---
mot: STOMP
titre: STOMP
niveau: 3
voir_aussi: []
docs:
- titre: Documentation STOMP
  url: https://docs.spring.io/spring-framework/reference/web/websocket/stomp.html
defis:
- affirmation: Un broker distribue les messages aux abonnés.
  reponse: vrai
  explication: STOMP ajoute des destinations au-dessus de WebSocket.
  phrase: STOMP ajoute des destinations au-dessus de WebSocket.
- affirmation: WebSocket fournit à lui seul les abonnements par destination.
  reponse: faux
  explication: C'est STOMP qui ajoute les destinations.
  phrase: 'Croire que WebSocket fournit les abonnements : c''est STOMP qui ajoute les destinations.'
---

## Définition

STOMP est **un protocole de messagerie texte** souvent transporté par WebSocket. Il ajoute destinations et abonnements que WebSocket seul n'a pas.

## Analogie

Des enveloppes adressées dans un tuyau, qui permettent de savoir à qui va chaque message.

## En Java

```java
@Override
public void registerStompEndpoints(StompEndpointRegistry registry) {
    registry.addEndpoint("/ws"); // point d'entrée des clients STOMP
}
```

## Pièges courants

- Croire que WebSocket fournit les abonnements : c'est STOMP qui ajoute les destinations.
- Oublier de configurer un broker : sans lui les abonnés ne reçoivent rien.

## À retenir

- STOMP ajoute des destinations au-dessus de WebSocket.
- Les clients s'abonnent à des destinations.
