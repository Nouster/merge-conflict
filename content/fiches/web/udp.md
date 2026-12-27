---
mot: UDP
titre: "UDP : transport sans connexion"
niveau: 3
voir_aussi: [DATAGRAM, MQTT]
docs:
  - titre: "MDN – Glossaire : UDP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/UDP
defis:
  - affirmation: "UDP n'offre ni connexion ni accusé de réception."
    reponse: vrai
    explication: "Le protocole n'a pas de mécanisme de reprise : c'est au programme de gérer la fiabilité."
    phrase: "UDP n'a ni connexion ni accusé de réception."
  - affirmation: "UDP renvoie automatiquement les paquets perdus."
    reponse: faux
    explication: "Il ne fait aucune reprise ; ce travail revient à l'application."
    phrase: "Croire qu'UDP est fiable : les paquets perdus ou hors ordre ne sont pas renvoyés par le protocole."
---

## Définition

**UDP** envoie des paquets sans connexion préalable ni accusé de réception : rien ne garantit l'arrivée ni l'ordre. Cette faible latence explique son usage pour la voix, la vidéo et les jeux.

## Analogie

Lancer des tracts depuis un avion : rapide, mais personne ne confirme que chacun est arrivé.

## En pratique

```javascript
const dgram = require('dgram');
const sock = dgram.createSocket('udp4');
sock.send('ping', 41234, '127.0.0.1');
```

## Pièges courants

- Croire qu'UDP est fiable : les paquets perdus ou hors ordre ne sont pas renvoyés par le protocole.
- Oublier les pare-feux : certains réseaux bloquent l'UDP, et il faut alors un relais.

## À retenir

- UDP n'a ni connexion ni accusé de réception.
- Sa faible latence sert à la voix, la vidéo et le jeu.
