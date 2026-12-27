---
mot: SYNC
titre: Synchrone
niveau: 2
voir_aussi: [ASYNC, WAIT, FILE]
docs:
  - titre: "Node.js – Synchronous fs API"
    url: https://nodejs.org/api/fs.html#synchronous-api
defis:
  - affirmation: "Une lecture synchrone est acceptable dans un script."
    reponse: vrai
    explication: "Rien d'autre n'attend."
    phrase: "Acceptable dans un script, à éviter dans un serveur."
  - affirmation: "Un appel synchrone rend la main avant d'avoir son résultat."
    reponse: faux
    explication: "Il bloque."
    phrase: "Synchrone : on attend avant de continuer."
---

## Définition

Un appel **synchrone** **bloque l'exécution jusqu'à son résultat**. Dans Node, ces variantes portent le suffixe `Sync` ; elles simplifient un script mais figent la boucle d'événements.

## Analogie

Faire la queue au guichet sans rien faire d'autre, au lieu de prendre un ticket.

## En pratique

```javascript
const fs = require('node:fs');

// synchrone : la ligne suivante attend la fin de la lecture
const brut = fs.readFileSync('panier.json', 'utf8');
const panier = JSON.parse(brut);
console.log(panier);
```

## Pièges courants

- Utiliser ces variantes dans le traitement d'une requête serveur.
- Mettre `await` devant et croire que l'appel devient non bloquant.

## À retenir

- Synchrone : on attend avant de continuer.
- Acceptable dans un script, à éviter dans un serveur.
