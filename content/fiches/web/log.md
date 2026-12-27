---
mot: LOG
titre: Journal (log)
niveau: 1
voir_aussi: [TRACE, CONSOLE]
docs:
  - titre: MDN – console.log()
    url: https://developer.mozilla.org/en-US/docs/Web/API/console/log_static
defis:
  - affirmation: "Un journal permet de reconstituer après coup ce qui s'est passé."
    reponse: vrai
    explication: "Les lignes sont horodatées et classées dans l'ordre des événements."
    phrase: "Un journal raconte ce qui s'est passé, dans l'ordre."
  - affirmation: "Un message d'information prouve qu'une erreur a eu lieu."
    reponse: faux
    explication: "Un niveau d'information marque un message normal ; l'échec a son propre niveau."
    phrase: "Confondre un journal avec une erreur : un message d'information n'indique pas qu'un échec a eu lieu."
---

## Définition

Un **journal** (log) est une suite de lignes horodatées écrites par un programme ou un serveur pour garder la trace de son activité. Chaque ligne décrit un événement, pour relire l'histoire après coup.

## Analogie

Le journal de bord d'un bateau : on y note chaque étape, pour savoir où l'on était.

## En pratique

```javascript
console.log("Panier validé : 3 articles");
console.error("Paiement refusé");
```

## Pièges courants

- Laisser des journaux bavards en production : ils ralentissent et peuvent révéler des données privées.
- Confondre un journal avec une erreur : un message d'information n'indique pas qu'un échec a eu lieu.

## À retenir

- Un journal raconte ce qui s'est passé, dans l'ordre.
- Il se relit après coup, surtout pour diagnostiquer une panne.
