---
mot: BREAK
titre: BREAK
niveau: 1
voir_aussi: [SWITCH, ELSE]
docs:
  - titre: "MDN – Instruction break"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break
defis:
  - affirmation: "Sans break, un switch exécute aussi le cas suivant."
    reponse: vrai
    explication: "C'est le « fallthrough » : l'exécution continue tant qu'aucun break ne l'arrête."
    phrase: "Oublier break dans un switch : le cas suivant s'exécute aussi."
  - affirmation: "break arrête toute la fonction qui le contient."
    reponse: faux
    explication: "break ne quitte que la boucle ou le switch ; return quitte la fonction."
    phrase: "Croire que break arrête la fonction : il ne quitte que la boucle ou le switch."
---

## Définition

Le mot-clé **break** arrête immédiatement la boucle ou le `switch` dans lequel il se trouve. Le programme reprend juste après ce bloc.

## Analogie

Comme un coup de sifflet qui arrête le tour de piste en cours, sans arrêter la course.

## En pratique

```javascript
for (let i = 0; i < 10; i++) {
  if (i === 3) break;
  console.log(i);
}
```

## Pièges courants

- Oublier break dans un switch : le cas suivant s'exécute aussi.
- Croire que break arrête la fonction : il ne quitte que la boucle ou le switch.

## À retenir

- break quitte la boucle ou le switch courant.
- Dans un switch, chaque cas se termine par break ou return.
