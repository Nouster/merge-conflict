---
mot: SWITCH
titre: SWITCH
niveau: 1
voir_aussi: [BREAK, ELSE]
docs:
  - titre: "MDN – switch"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
defis:
  - affirmation: "default s'exécute si aucun case ne correspond."
    reponse: vrai
    explication: "C'est le cas de repli du switch."
    phrase: "default s'exécute si aucun case ne correspond."
  - affirmation: "switch utilise une égalité souple : '1' correspond bien à 1."
    reponse: faux
    explication: "La comparaison est stricte (===) ; les types doivent être identiques."
    phrase: "Comparer une chaîne à un nombre : switch utilise l'égalité stricte, '1' ne correspond pas à 1."
---

## Définition

**switch** compare une valeur à plusieurs `case` et exécute le bloc du premier cas qui correspond ; `default` sert de repli. La comparaison est stricte (===).

## Analogie

Un aiguillage de train : la voie dépend de la destination annoncée.

## En pratique

```javascript
switch (jour) {
  case 'sam':
    console.log('Week-end'); break;
  default:
    console.log('Semaine');
}
```

## Pièges courants

- Oublier break : le code du cas suivant s'exécute aussi (fallthrough).
- Comparer une chaîne à un nombre : switch utilise l'égalité stricte, '1' ne correspond pas à 1.

## À retenir

- switch compare avec === et exécute le premier cas qui correspond.
- default s'exécute si aucun case ne correspond.
