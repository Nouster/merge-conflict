---
mot: "NULL"
titre: "NULL"
niveau: 1
voir_aussi: [NAN, "TRUE"]
docs:
  - titre: "MDN – Glossaire : Null"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Null
defis:
  - affirmation: "null signifie une absence de valeur volontaire."
    reponse: vrai
    explication: "Contrairement à undefined, qui n'est pas posé par le programmeur."
    phrase: "null marque une absence volontaire de valeur."
  - affirmation: "null et undefined sont strictement égaux."
    reponse: faux
    explication: "null === undefined est faux ; seul null == undefined est vrai."
    phrase: "Confondre null et undefined : null est une absence voulue, undefined une valeur jamais définie."
---

## Définition

**null** est une valeur qui signifie « aucune valeur », une absence voulue et explicite. Elle s'écrit en minuscules, comme true.

## Analogie

Une case cochée exprès sur un formulaire pour dire qu'on ne met rien.

## En pratique

```javascript
const utilisateur = null;
console.log(utilisateur === null);    // true
console.log(utilisateur ?? 'invité'); // 'invité'
```

## Pièges courants

- Confondre null et undefined : null est une absence voulue, undefined une valeur jamais définie.
- Supposer qu'une valeur n'est jamais null : une API peut renvoyer null sans prévenir.

## À retenir

- null marque une absence volontaire de valeur.
- Teste null avec === ou fournis une valeur de secours avec ??.
