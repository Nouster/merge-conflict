---
mot: THEN
titre: THEN
niveau: 1
voir_aussi: [PROMISE, ASYNC, AWAIT]
docs:
  - titre: "MDN – Promise.prototype.then()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then
defis:
  - affirmation: "then() renvoie une nouvelle promesse, ce qui permet de l'enchaîner."
    reponse: vrai
    explication: "C'est ce qui rend possible la chaîne de then."
    phrase: "then() réagit au succès d'une promesse et renvoie une nouvelle promesse."
  - affirmation: "Un then se déclenche aussi quand la promesse est rompue."
    reponse: faux
    explication: "Il ne réagit qu'au succès ; l'échec se gère avec catch()."
    phrase: "Oublier return dans un then qui crée une promesse : l'étape suivante n'attend pas."
---

## Définition

**then()** est une méthode de promesse : elle reçoit la fonction à exécuter quand la promesse est tenue, et renvoie une nouvelle promesse. Chaque then peut donc être enchaîné au suivant.

## Analogie

Un tapis roulant : chaque étape prend le résultat de la précédente et le transmet.

## En pratique

```javascript
fetch('/api/fiche')
  .then((reponse) => reponse.json())
  .then((data) => console.log(data));
```

## Pièges courants

- Oublier return dans un then qui crée une promesse : l'étape suivante n'attend pas.
- Oublier de renvoyer une valeur dans un then : l'étape suivante reçoit undefined.

## À retenir

- then() réagit au succès d'une promesse et renvoie une nouvelle promesse.
- Chaque then reçoit le résultat du précédent.
