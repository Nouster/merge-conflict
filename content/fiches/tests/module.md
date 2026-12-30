---
mot: MODULE
titre: Module
niveau: 2
voir_aussi: [IMPORT, MOCK, PACKAGE]
docs:
  - titre: Jest – ECMAScript Modules
    url: https://jestjs.io/docs/ecmascript-modules
defis:
  - affirmation: "L'état d'un module persiste tant qu'il reste en cache."
    reponse: vrai
    explication: "Les imports suivants reçoivent la même instance."
    phrase: "Son état est mis en cache."
  - affirmation: "Il faut toujours doubler un module entier pour gêner une fonction."
    reponse: faux
    explication: "On peut espionner la seule fonction."
    phrase: "Doubler un module entier alors qu'une seule fonction gêne."
---

## Définition

Un module est **un fichier de code qui expose des éléments** à importer. En test, on peut le remplacer entièrement par une doublure.

## Analogie

Une prise électrique : on peut brancher à la place un appareil de mesure.

## En pratique

```javascript
jest.mock('node:fs'); // tout le module est doublé

const fs = require('node:fs');

test('lecture simulée', () => {
  fs.readFileSync.mockReturnValue('ok');
  expect(fs.readFileSync('x')).toBe('ok');
});
```

## Pièges courants

- Doubler un module entier alors qu'une seule fonction gêne.
- Oublier que le cache des imports conserve l'état d'un module.

## À retenir

- Il a des exports.
- Son état est mis en cache.
