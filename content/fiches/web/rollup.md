---
mot: ROLLUP
titre: Rollup
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Rollup
  url: https://rollupjs.org/introduction/
defis:
- affirmation: Les modules CommonJS demandent un greffon.
  reponse: vrai
  explication: L'analyse des imports ES permet d'écarter les exports non utilisés.
  phrase: L'analyse des imports ES permet d'écarter les exports non utilisés.
- affirmation: Rollup lit les modules CommonJS sans aucun greffon.
  reponse: faux
  explication: Ajouter le greffon commonjs.
  phrase: 'Importer des modules CommonJS sans greffon : ajouter le greffon commonjs.'
---

## Définition

Rollup est **un empaqueteur qui réunit des modules ES en quelques fichiers**. Il retire le code inutilisé, ce qui plaît aux auteurs de bibliothèques.

## Analogie

Faire sa valise en n'emportant que les affaires qu'on portera vraiment.

## En pratique

```javascript
// rollup.config.js
export default {
  input: 'src/index.js', // point d'entrée dont les imports sont suivis
  output: { file: 'dist/bundle.js', format: 'es' },
};
```

## Pièges courants

- Importer des modules CommonJS sans greffon : ajouter le greffon commonjs.
- Croire que tout code inutilisé disparaît : un module avec effets de bord peut être conservé.

## À retenir

- L'analyse des imports ES permet d'écarter les exports non utilisés.
- Le format ES convient bien aux bibliothèques.
