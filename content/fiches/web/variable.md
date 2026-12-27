---
mot: VARIABLE
titre: VARIABLE
niveau: 1
voir_aussi: [CONST, PROPERTY]
docs:
  - titre: "MDN – Glossaire : Variable"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Variable
defis:
  - affirmation: "let permet de réaffecter une variable, const non."
    reponse: vrai
    explication: "const fige la référence ; let autorise une nouvelle affectation."
    phrase: "let permet de réaffecter, const non."
  - affirmation: "Déclarer deux fois let le même nom dans un bloc est autorisé."
    reponse: faux
    explication: "C'est une erreur de syntaxe."
    phrase: "Déclarer deux fois la même variable avec let dans le même bloc : c'est une erreur de syntaxe."
---

## Définition

Une **variable** est un nom qui désigne un emplacement en mémoire où l'on stocke une valeur. La valeur peut changer au fil du programme, selon la déclaration utilisée.

## Analogie

Une étiquette sur une boîte : le nom ne change pas, mais on peut y remettre autre chose.

## En pratique

```javascript
let score = 0;
score = score + 10;
console.log(score); // 10
```

## Pièges courants

- Affecter une variable sans la déclarer : en mode strict c'est une erreur, sinon elle devient globale.
- Déclarer deux fois la même variable avec let dans le même bloc : c'est une erreur de syntaxe.

## À retenir

- Une variable associe un nom à une valeur.
- let permet de réaffecter, const non.
