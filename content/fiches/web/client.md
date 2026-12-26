---
mot: CLIENT
titre: Client
niveau: 1
voir_aussi: [SERVER, REQUEST, PROXY]
docs:
  - titre: MDN – Vue d'ensemble de HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
defis:
  - affirmation: "Un même logiciel peut être client pour une requête et serveur pour une autre."
    reponse: vrai
    explication: "Client et serveur désignent un rôle dans un échange, pas une machine fixe."
    phrase: "Croire que client désigne une machine : c'est un rôle, un logiciel peut être client pour une requête et serveur pour une autre."
  - affirmation: "Le client décide seul du contenu renvoyé par le serveur."
    reponse: faux
    explication: "Le serveur décide du code et du contenu de la réponse."
    phrase: "Croire que le client contrôle la réponse : le serveur décide du code et du contenu renvoyé."
---

## Définition

Un **client** est le logiciel qui envoie une **requête** à un serveur et attend sa réponse. Le navigateur, une application mobile ou la commande curl sont des clients.

## Analogie

Le client d'un restaurant passe commande ; le serveur apporte le plat.

## En pratique

```bash
# curl agit comme un client HTTP
curl -I https://developer.mozilla.org/
```

## Pièges courants

- Croire que client désigne une machine : c'est un rôle, un logiciel peut être client pour une requête et serveur pour une autre.
- Croire que le client contrôle la réponse : le serveur décide du code et du contenu renvoyé.

## À retenir

- Le client est celui qui demande.
- Le serveur est celui qui répond.
