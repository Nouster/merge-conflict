---
mot: AWAIT
titre: AWAIT
niveau: 1
voir_aussi: [ASYNC, PROMISE]
docs:
  - titre: "MDN – await"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
defis:
  - affirmation: "await ne bloque que la fonction async qui le contient."
    reponse: vrai
    explication: "Le reste du programme continue pendant l'attente."
    phrase: "await ne bloque que la fonction async qui le contient."
  - affirmation: "Un await oublié donne directement la valeur de la promesse."
    reponse: faux
    explication: "Sans await, on obtient l'objet promesse, pas sa valeur."
    phrase: "Oublier await : on récupère la promesse elle-même, pas sa valeur."
---

## Définition

**await** attend qu'une promesse soit réglée et donne sa valeur. Il ne peut être utilisé que dans une fonction async, ou au premier niveau d'un module.

## Analogie

Au guichet, tu attends ton tour sans bloquer les autres personnes du hall.

## En pratique

```javascript
async function afficher() {
  const reponse = await fetch('/api/fiche');
  console.log(reponse.status);
}
```

## Pièges courants

- Utiliser await dans une fonction non async : erreur de syntaxe, sauf au premier niveau d'un module.
- Oublier await : on récupère la promesse elle-même, pas sa valeur.

## À retenir

- await donne la valeur d'une promesse, une fois réglée.
- await ne bloque que la fonction async qui le contient.
