---
mot: "CAMEL"
titre: "camelCase"
niveau: 2
voir_aussi: [SNAKE, PREFIX]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Camel_case
defis:
  - reponse: vrai
    affirmation: "En JavaScript, les méthodes intégrées suivent le camelCase, comme Object.getOwnPropertyNames."
    explication: "Le camelCase accole les mots sans séparateur, avec une majuscule à chaque mot suivant."
    phrase: "En JavaScript, les méthodes intégrées suivent le camelCase, comme Object.getOwnPropertyNames."
  - reponse: faux
    affirmation: "En camelCase, le premier mot commence aussi par une majuscule."
    explication: "En camelCase, le premier mot reste en minuscules ; c'est le PascalCase qui majuscule tout."
    phrase: "Ne pas confondre camelCase et PascalCase : ce dernier commence aussi par une majuscule, comme pour une classe."
---

## Définition

Le **camelCase** écrit un nom en accolant les mots, chacun commençant par une majuscule sauf le premier, comme `userId`. C'est la convention usuelle des variables et des méthodes en JavaScript.

## Analogie

C'est une suite de mots collés, avec une majuscule pour marquer le début de chaque nouveau mot.

## En pratique

```javascript
const userId = 42;
function getUserName(id) { return "Ada"; }
console.log(getUserName(userId));
```

## Pièges courants

- Ne pas confondre camelCase et PascalCase : ce dernier commence aussi par une majuscule, comme pour une classe.
- Une constante en majuscules séparées par des tirets bas, comme MAX_SIZE, n'est pas du camelCase.

## À retenir

- Le camelCase accole les mots sans séparateur.
- En JavaScript, les méthodes intégrées suivent le camelCase, comme Object.getOwnPropertyNames.
