---
mot: REALTIME
titre: "REALTIME : données poussées dès qu'elles existent"
niveau: 3
voir_aussi: [IDLE, CHANNEL]
docs:
  - titre: "MDN – Glossaire : latence"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Latency
defis:
  - affirmation: "En temps réel, la latence est le délai entre l'envoi et la réception."
    reponse: vrai
    explication: "C'est la définition de la latence réseau."
    phrase: "La latence est le délai entre envoi et réception."
  - affirmation: "Le temps réel ne subit aucune latence réseau."
    reponse: faux
    explication: "Un délai de transport existe toujours, même faible."
    phrase: "Croire que « temps réel » veut dire instantané : il existe toujours une latence réseau."
---

## Définition

Le **temps réel** (realtime) désigne une application qui reçoit les changements dès qu'ils surviennent, sans recharger la page ni interroger le serveur en boucle. La latence est le délai entre l'envoi et la réception : le temps réel vise un délai faible et stable.

## Analogie

Un direct à la télé contre une rediffusion : le spectacle arrive pendant qu'il se passe.

## En pratique

```javascript
const ws = new WebSocket('wss://exemple.fr/live');
ws.onmessage = (e) => afficher(e.data);
```

## Pièges courants

- Croire que « temps réel » veut dire instantané : il existe toujours une latence réseau.
- Interroger le serveur toutes les secondes et appeler cela du temps réel : c'est du polling, plus lent et plus coûteux.

## À retenir

- Le temps réel pousse les données dès qu'elles existent.
- La latence est le délai entre envoi et réception.
