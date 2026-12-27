---
mot: PEER
titre: "Pair"
niveau: 3
voir_aussi: [ICE, MESH]
docs:
  - titre: "MDN – Glossaire : P2P"
    url: https://developer.mozilla.org/en-US/docs/Glossary/P2P
defis:
  - affirmation: "Un pair est forcément un serveur central."
    reponse: faux
    explication: "Un pair est un nœud au même niveau que les autres, souvent un navigateur."
    phrase: "Croire qu'un pair est forcément un serveur : il peut être le navigateur d'un utilisateur."
  - affirmation: "La connexion directe passe souvent par une procédure ICE."
    reponse: vrai
    explication: "Cette procédure teste les chemins réseau entre les deux nœuds."
    phrase: "La connexion directe passe souvent par une procédure ICE."
---

## Définition

Un **pair** (peer) est un nœud qui échange directement avec les autres nœuds, sans hiérarchie client-serveur. En WebRTC, chaque navigateur d'un appel vidéo est un pair relié à l'autre par une connexion directe.

## Analogie

Deux élèves qui échangent leurs cahiers entre eux, sans passer par le bureau du professeur.

## En pratique

```javascript
const pc = new RTCPeerConnection();
const canal = pc.createDataChannel("chat");
canal.onmessage = (e) => console.log(e.data);
```

## Pièges courants

- Croire qu'un pair est forcément un serveur : il peut être le navigateur d'un utilisateur.
- Penser qu'un pair n'a besoin d'aucun intermédiaire : il faut souvent un serveur de signalisation pour se trouver.

## À retenir

- Un pair échange directement avec ses voisins.
- La connexion directe passe souvent par une procédure ICE.
