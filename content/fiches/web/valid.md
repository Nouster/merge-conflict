---
mot: VALID
titre: "Valide (valid)"
niveau: 1
voir_aussi: [NOTNULL]
docs:
  - titre: "MDN – JSON.parse"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
defis:
  - affirmation: "Un JSON avec une virgule après le dernier champ est valide."
    reponse: faux
    explication: "`JSON.parse` lève une `SyntaxError`."
    phrase: "Laisser une virgule après le dernier champ d'un JSON."
  - affirmation: "Un document valide peut contenir des données fausses."
    reponse: vrai
    explication: "La syntaxe ne dit rien du sens."
    phrase: "Valide veut dire bien écrit, pas forcément juste."
---

## Définition

Un document est **valide** (valid) quand il respecte entièrement la **syntaxe** de son langage. Un JSON mal formé ne l'est pas : `JSON.parse` lève alors une `SyntaxError`.

## Analogie

Une phrase sans faute de grammaire : bien écrite, même si elle dit une bêtise.

## En pratique

```javascript
JSON.parse('{"titre": "Dune"}');   // valide

try {
  JSON.parse('{"titre": "Dune",}');  // virgule en trop
} catch (e) {
  console.log(e.name);              // SyntaxError
}
```

## Pièges courants

- Laisser une virgule après le dernier champ d'un JSON.
- Croire qu'un document valide contient de bonnes données.

## À retenir

- Valide veut dire bien écrit, pas forcément juste.
- `JSON.parse` refuse un JSON mal formé.
