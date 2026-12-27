---
mot: WARN
titre: "Niveau WARN"
niveau: 1
voir_aussi: [LOG, ERROR, WARNING, LOGGER]
docs:
  - titre: "MDN – API Console"
    url: https://developer.mozilla.org/en-US/docs/Web/API/console
defis:
  - affirmation: "Un avertissement n'arrête pas le programme."
    reponse: vrai
    explication: "Il signale seulement un problème possible."
    phrase: "Un avertissement n'arrête rien."
  - affirmation: "Un avertissement affiché fait toujours échouer le test."
    reponse: faux
    explication: "Sans règle particulière, le test continue."
    phrase: "Croire qu'un avertissement fait échouer le test."
---

## Définition

`warn` est le niveau de message qui **signale un problème sans arrêter le programme**. Il attire l'œil entre l'information ordinaire et l'erreur.

## Analogie

Le voyant orange d'une voiture : on peut rouler, mais il faut regarder.

## En pratique

```javascript
const { test, expect } = require('@jest/globals');

test('avertit', () => {
  const espion = jest.spyOn(console, 'warn').mockImplementation(() => {});
  console.warn('Méthode dépréciée'); // signale sans arrêter
  expect(espion).toHaveBeenCalled();
  espion.mockRestore();
});
```

## Pièges courants

- Croire qu'un avertissement fait échouer le test.
- Laisser s'accumuler les avertissements : on finit par ne plus les lire.

## À retenir

- WARN alerte, ERROR signale un échec d'opération.
- Un avertissement n'arrête rien.
