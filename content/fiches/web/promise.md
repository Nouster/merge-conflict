---
mot: PROMISE
titre: PROMISE
niveau: 1
voir_aussi: [THEN, AWAIT, ASYNC]
docs:
  - titre: "MDN – Promise"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
defis:
  - affirmation: "Une promesse ne change plus d'état une fois tenue ou rompue."
    reponse: vrai
    explication: "Elle ne peut passer de « en attente » à « tenue » ou « rompue » qu'une seule fois."
    phrase: "Une promesse est en attente, tenue ou rompue, puis elle est figée."
  - affirmation: "Une promesse rompue ne produit jamais de message d'erreur."
    reponse: faux
    explication: "Une rupture non gérée est signalée dans la console."
    phrase: "Oublier de gérer l'échec : sans catch, une promesse rompue finit en erreur non gérée."
---

## Définition

Une **promesse** (Promise) représente un résultat pas encore disponible. Elle est en attente, puis tenue (réussie) ou rompue (en échec), et ne change plus d'état ensuite.

## Analogie

Un bon de commande : tu sais déjà quand la livraison est prévue, sans l'avoir encore reçue.

## En pratique

```javascript
const attente = new Promise((resolve) => {
  setTimeout(() => resolve('prête'), 1000);
});
attente.then((valeur) => console.log(valeur));
```

## Pièges courants

- Oublier de gérer l'échec : sans catch, une promesse rompue finit en erreur non gérée.
- Croire que then() est synchrone : le traitement reste asynchrone, même si la promesse est déjà tenue.

## À retenir

- Une promesse est en attente, tenue ou rompue, puis elle est figée.
- then() et catch() réagissent à son issue.
