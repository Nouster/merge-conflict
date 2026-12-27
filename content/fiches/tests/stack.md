---
mot: STACK
titre: "Pile d'appels"
niveau: 1
voir_aussi: [STACKTRACE, DEBUG, METHOD, BREAKPOINT]
docs:
  - titre: "MDN – Error.stack"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack
defis:
  - affirmation: "La pile suit la règle du dernier entré, premier sorti."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "La pile suit la règle « dernier entré, premier sorti »."
  - affirmation: "L'appel le plus récent se trouve en bas de la pile."
    reponse: faux
    explication: "Il est en haut."
    phrase: "En haut de la pile se trouve l'appel le plus récent."
---

## Définition

La **pile** (stack) mémorise les appels de méthodes en cours : **le dernier appelé est le premier terminé**. Le débogueur l'affiche pour montrer comment on est arrivé à la ligne courante.

## Analogie

Une pile d'assiettes : on retire toujours celle posée en dernier.

## En pratique

```javascript
function total() {
  return new Error().stack; // liste les appels en cours
}
function payer() {
  return total();
}
console.log(payer());
```

## Pièges courants

- Lire la pile de bas en haut en croyant que le bas est l'erreur.
- Oublier qu'une récursion sans condition d'arrêt fait déborder la pile.

## À retenir

- La pile suit la règle « dernier entré, premier sorti ».
- En haut de la pile se trouve l'appel le plus récent.
