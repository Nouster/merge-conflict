---
mot: UPSTREAM
titre: "UPSTREAM : sens client vers serveur"
niveau: 3
voir_aussi: [OPCODE, EMIT]
docs:
  - titre: "MDN – WebSocket"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
defis:
  - affirmation: "Le sens upstream va du client vers le serveur."
    reponse: vrai
    explication: "Upstream désigne le sens montant, celui qu'on envoie au serveur."
    phrase: "Upstream désigne le sens client vers serveur."
  - affirmation: "Chez la plupart des abonnés ADSL, le débit montant égale le débit descendant."
    reponse: faux
    explication: "Sur l'ADSL, le débit montant est en général nettement plus faible."
    phrase: "Croire que la connexion est symétrique en débit : chez beaucoup de fournisseurs ADSL, le montant est bien plus faible."
---

## Définition

Le **sens montant** (UPSTREAM) désigne les données qui vont du client vers le serveur ; le sens inverse est le downstream. En temps réel, une même connexion transporte souvent les deux sens à la fois.

## Analogie

La voie d'une autoroute qui monte vers la ville : ce qui part de chez vous vers le centre.

## En pratique

```javascript
const message = { type: 'move', x: 4 };
socket.send(JSON.stringify(message));
```

## Pièges courants

- Croire que la connexion est symétrique en débit : chez beaucoup de fournisseurs ADSL, le montant est bien plus faible.
- Envoyer un flux continu en montant sans limite : le débit montant sature vite et ralentit tout le reste.

## À retenir

- Upstream désigne le sens client vers serveur.
- Le débit montant est souvent plus faible que le descendant.
