---
mot: CLOSE
titre: "Fermeture de connexion"
niveau: 3
voir_aussi: [REFUSED]
docs:
  - titre: "MDN – WebSocket.close()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close
defis:
  - affirmation: "Fermer une connexion libère le socket ou le flux, et prévient l'autre extrémité."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Fermer une connexion libère le socket ou le flux, et prévient l'autre extrémité."
    phrase: "Fermer une connexion libère le socket ou le flux, et prévient l'autre extrémité."
  - affirmation: "Fermer un WebSocket supprime immédiatement tous les messages déjà reçus."
    reponse: faux
    explication: "La fermeture ne vide pas les messages reçus ; elle libère seulement la connexion."
    phrase: "Oublier de fermer une réponse ou un flux : les sockets s'accumulent et finissent par saturer le serveur."
---

## Définition

**Fermer** une connexion, c'est libérer le socket ou le flux côté application, ce qui permet au système de le recycler. En WebSocket, `close()` envoie une demande de fermeture à l'autre extrémité.

## Analogie

Raccrocher le téléphone une fois l'appel terminé, pour libérer la ligne.

## En pratique

```javascript
const ws = new WebSocket("wss://exemple.fr/chat");
ws.addEventListener("open", () => ws.close(1000, "fin de session"));
```

## Pièges courants

- Oublier de fermer une réponse ou un flux : les sockets s'accumulent et finissent par saturer le serveur.
- Croire qu'une connexion fermée d'un côté l'est forcément de l'autre : la fermeture TCP se fait dans les deux sens.

## À retenir

- Fermer une connexion libère le socket ou le flux, et prévient l'autre extrémité.
- En WebSocket, `close()` lance une fermeture propre avec un code optionnel.
