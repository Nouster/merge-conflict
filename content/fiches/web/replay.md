---
mot: REPLAY
titre: "REPLAY : rejouer depuis le dernier id"
niveau: 3
voir_aussi: [RECONNECT, DLQ]
docs:
  - titre: "MDN – Utiliser les Server-sent events"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
defis:
  - affirmation: "Le navigateur renvoie le dernier id reçu lors d'une reconnexion SSE."
    reponse: vrai
    explication: "EventSource envoie Last-Event-ID, que le serveur utilise pour reprendre."
    phrase: "Un flux SSE se rejoue depuis le dernier `id` reçu."
  - affirmation: "Le navigateur conserve tous les événements SSE manqués pendant la coupure."
    reponse: faux
    explication: "Le navigateur n'en garde pas : c'est au serveur de stocker de quoi rejouer."
    phrase: "Croire que le navigateur garde les événements : il ne garde que le dernier `id`, le serveur doit tout stocker."
---

## Définition

**Rejouer** un flux consiste à renvoyer les événements manqués après une coupure. En SSE, le navigateur envoie le dernier `id` reçu dans l'en-tête `Last-Event-ID`, et le serveur reprend à partir de là.

## Analogie

Reprendre un épisode de série là où on s'était arrêté, et non au début.

## En pratique

```text
id: 41
data: {"n":41}

id: 42
data: {"n":42}
```

## Pièges courants

- Oublier de reprendre `Last-Event-ID` côté serveur : le flux repart du début ou du présent.
- Croire que le navigateur garde les événements : il ne garde que le dernier `id`, le serveur doit tout stocker.

## À retenir

- Un flux SSE se rejoue depuis le dernier `id` reçu.
- Le serveur doit garder assez d'événements pour rejouer.
