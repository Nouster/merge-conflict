---
mot: SIGNALR
titre: "Temps réel avec SignalR"
niveau: 3
voir_aussi: [ONCLOSE, NATS]
docs:
  - titre: "Microsoft Learn – SignalR"
    url: https://learn.microsoft.com/aspnet/core/signalr/introduction
defis:
  - affirmation: "SignalR bascule seul entre WebSocket, Server-Sent Events et long polling."
    reponse: vrai
    explication: "Le transport est négocié selon ce que le navigateur et le serveur supportent."
    phrase: "Croire qu'il faut choisir le transport : SignalR bascule seul entre WebSocket, SSE et long polling."
  - affirmation: "Un Hub SignalR s'exécute dans le navigateur."
    reponse: faux
    explication: "Le Hub est un objet côté serveur ; le client appelle ses méthodes."
    phrase: "Oublier qu'un Hub est côté serveur : le client appelle ses méthodes à distance."
---

## Définition

**SignalR** est une bibliothèque .NET qui ajoute la communication temps réel entre serveur et clients. Elle choisit automatiquement le transport disponible, WebSocket de préférence.

## Analogie

Un standard d'accueil qui route l'appel par la ligne disponible, sans que l'appelant ait à s'en occuper.

## En pratique

```javascript
const connexion = new signalR.HubConnectionBuilder()
  .withUrl("/chat")
  .build();
await connexion.start();
```

## Pièges courants

- Croire qu'il faut choisir le transport : SignalR bascule seul entre WebSocket, SSE et long polling.
- Oublier qu'un Hub est côté serveur : le client appelle ses méthodes à distance.

## À retenir

- SignalR choisit le transport disponible, le plus souvent WebSocket.
- Un Hub expose des méthodes appelées en temps réel par les clients.
