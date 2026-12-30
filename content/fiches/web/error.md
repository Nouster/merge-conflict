---
mot: ERROR
titre: Erreur
niveau: 1
voir_aussi: [CRASH, TRACE]
docs:
  - titre: MDN – Error
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error
defis:
  - affirmation: "En HTTP, un statut 5xx désigne une erreur côté serveur."
    reponse: vrai
    explication: "Les 4xx désignent le client, les 5xx le serveur."
    phrase: "Confondre erreur côté client (4xx) et côté serveur (5xx)."
  - affirmation: "Attraper une erreur suffit toujours à la corriger."
    reponse: faux
    explication: "Un catch vide masque le problème sans le résoudre."
    phrase: "Attraper une erreur sans rien faire : le problème disparaît de l'écran sans être corrigé."
---

## Définition

Une **erreur** (error) est un signal qu'une opération a échoué. En JavaScript, elle est levée avec `throw` et porte un message ainsi qu'une pile d'appels ; en HTTP, les statuts 4xx et 5xx signalent des échecs.

## Analogie

Le voyant orange de la voiture : il ne dit pas quoi réparer, il signale qu'il faut regarder.

## En pratique

```javascript
try {
  JSON.parse("{ pas du json");
} catch (erreur) {
  console.log(erreur.message);
}
```

## Pièges courants

- Attraper une erreur sans rien faire : le problème disparaît de l'écran sans être corrigé.
- Confondre erreur côté client (4xx) et côté serveur (5xx).

## À retenir

- Une erreur est un signal d'échec, pas le problème lui-même.
- 4xx désigne le client, 5xx le serveur.
