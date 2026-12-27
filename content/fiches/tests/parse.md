---
mot: PARSE
titre: Parser
niveau: 2
voir_aussi: [JSON, STRING, ERROR, INVALID]
docs:
  - titre: MDN – JSON.parse
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
defis:
  - affirmation: "Un texte bien formé peut quand même manquer d'un champ attendu."
    reponse: vrai
    explication: "La syntaxe et le contenu se vérifient à part."
    phrase: "Un texte bien formé peut quand même manquer d'un champ attendu."
  - affirmation: "Des entrées parfaites suffisent pour tester une lecture de texte."
    reponse: faux
    explication: "Les entrées cassées révèlent les bugs."
    phrase: "Ne tester que des entrées parfaites."
---

## Définition

Parser, c'est **transformer un texte brut en données structurées** selon des règles. Un bon test couvre le texte valide et le texte mal formé.

## Analogie

Découper une phrase en sujet, verbe et complément pour la comprendre.

## En pratique

```javascript
const assert = require('node:assert');

assert.deepStrictEqual(JSON.parse('{"n": 1}'), { n: 1 }); // texte vers objet
assert.throws(() => JSON.parse('{n: 1}'), SyntaxError);
```

## Pièges courants

- Ne tester que des entrées parfaites.
- Croire qu'un texte bien formé contient forcément les bons champs.

## À retenir

- Un texte bien formé peut quand même manquer d'un champ attendu.
- La forme ne garantit pas le contenu.
