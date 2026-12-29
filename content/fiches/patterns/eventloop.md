---
mot: EVENTLOOP
titre: Event loop (boucle d'évènements)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Event loop (boucle d'évènements)
  url: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
defis:
- affirmation: Un minuteur à zéro milliseconde attend la fin du code en cours.
  reponse: vrai
  explication: Un gestionnaire long bloque tous les autres.
  phrase: Un gestionnaire long bloque tous les autres.
- affirmation: Un long calcul dans un gestionnaire ne gêne pas les autres évènements.
  reponse: faux
  explication: Le découper ou le confier à un autre thread.
  phrase: 'Faire un long calcul dans un gestionnaire : le découper ou le confier à un autre thread.'
---

## Définition

Une event loop est **une boucle qui prend les évènements un par un et exécute leur gestionnaire**. Un seul thread sert ainsi de nombreuses connexions, à condition de ne jamais le bloquer.

## Analogie

Un serveur seul qui passe de table en table sans rester attendre en cuisine.

## En pratique

```javascript
console.log("A");
setTimeout(() => console.log("C"), 0); // mis en file, exécuté par la boucle
console.log("B");
```

## Pièges courants

- Faire un long calcul dans un gestionnaire : le découper ou le confier à un autre thread.
- Croire qu'un délai de 0 s'exécute immédiatement : le code en cours finit d'abord.

## À retenir

- Un gestionnaire long bloque tous les autres.
- Les entrées-sorties sont non bloquantes.
