---
mot: ELSE
titre: ELSE
niveau: 1
voir_aussi: [SWITCH, BREAK]
docs:
  - titre: "MDN – if...else"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
defis:
  - affirmation: "else ne prend jamais de condition."
    reponse: vrai
    explication: "Pour tester une autre condition, il faut écrire else if."
    phrase: "else ne prend pas de condition ; pour en tester une, écris else if."
  - affirmation: "Un point-virgule après if (…) ne change rien au bloc."
    reponse: faux
    explication: "Il rend le bloc suivant toujours exécuté."
    phrase: "Mettre un point-virgule après la condition du if : le bloc suivant s'exécute alors toujours."
---

## Définition

**else** ouvre le bloc exécuté quand la condition du `if` précédent est fausse. Un bloc else ne prend jamais de condition.

## Analogie

Le plan B : si le plan A n'est pas possible, on fait celui-là.

## En pratique

```javascript
if (age >= 18) {
  console.log('Majeur');
} else {
  console.log('Mineur');
}
```

## Pièges courants

- Oublier les accolades : seule la ligne suivante part dans le else.
- Mettre un point-virgule après la condition du if : le bloc suivant s'exécute alors toujours.

## À retenir

- else s'exécute quand le if est faux.
- else ne prend pas de condition ; pour en tester une, écris else if.
