---
mot: ASYNC
titre: ASYNC
niveau: 1
voir_aussi: [AWAIT, PROMISE]
docs:
  - titre: "MDN – Fonctions async"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
defis:
  - affirmation: "Une fonction async renvoie toujours une promesse."
    reponse: vrai
    explication: "Même si elle retourne une simple valeur, celle-ci est enveloppée dans une promesse."
    phrase: "Une fonction async renvoie toujours une promesse."
  - affirmation: "Marquer une fonction async la rend automatiquement parallèle."
    reponse: faux
    explication: "Le code tourne toujours sur un seul fil ; async ne fait que gérer l'attente."
    phrase: "Oublier que async ne rend pas le code parallèle : une seule tâche tourne à la fois sur le fil principal."
---

## Définition

Le mot-clé **async** placé devant une fonction la rend asynchrone : elle renvoie toujours une promesse, même si elle retourne une simple valeur. Il permet d'utiliser await dedans.

## Analogie

Un bon de commande : tu reçois tout de suite le reçu, la marchandise arrive plus tard.

## En pratique

```javascript
async function charger() {
  return 42;
}
charger().then((valeur) => console.log(valeur));
```

## Pièges courants

- Attendre une valeur directe d'une fonction async : on reçoit une promesse, il faut await ou then.
- Oublier que async ne rend pas le code parallèle : une seule tâche tourne à la fois sur le fil principal.

## À retenir

- Une fonction async renvoie toujours une promesse.
- async sert surtout à utiliser await dans la fonction.
