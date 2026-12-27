---
mot: UPGRADE
titre: Mise à niveau (Upgrade)
niveau: 1
voir_aussi: [REFRESH, INFO]
docs:
  - titre: MDN – 426 Upgrade Required
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/426
defis:
  - affirmation: "WebSocket démarre par une requête HTTP qui demande un Upgrade."
    reponse: vrai
    explication: "Le serveur accepte le changement de protocole, puis la connexion reste ouverte."
    phrase: "WebSocket commence par une requête HTTP avec Upgrade."
  - affirmation: "Upgrade installe une mise à jour du logiciel du serveur."
    reponse: faux
    explication: "Il négocie seulement le protocole de la connexion."
    phrase: "Croire que Upgrade installe un logiciel : il négocie seulement le protocole de la connexion."
---

## Définition

L'en-tête **Upgrade** demande de changer de protocole pendant un échange. Il sert notamment à passer d'HTTP à WebSocket ; le statut 426 Upgrade Required demande au client de passer à un protocole plus récent.

## Analogie

Passer d'une petite route à l'autoroute : on change de voie, mais sur accord de la route.

## En pratique

```http
GET /chat HTTP/1.1
Connection: Upgrade
Upgrade: websocket
```

## Pièges courants

- Croire que Upgrade installe un logiciel : il négocie seulement le protocole de la connexion.
- Oublier Connection: Upgrade : sans lui, le serveur ignore la demande.

## À retenir

- Upgrade demande de changer de protocole.
- WebSocket commence par une requête HTTP avec Upgrade.
