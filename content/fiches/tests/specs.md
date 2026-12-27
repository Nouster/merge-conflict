---
mot: SPECS
titre: Specs
niveau: 2
voir_aussi: [SPEC, BEHAVIOR, DESCRIBE, TDD]
docs:
  - titre: Jest – Configuration
    url: https://jestjs.io/docs/configuration
defis:
  - affirmation: "Une bonne spec décrit un comportement observable."
    reponse: vrai
    explication: "Elle survit aux refontes internes."
    phrase: "Elle décrit un comportement observable."
  - affirmation: "Des cas nommés `test1` et `test2` suffisent comme description."
    reponse: faux
    explication: "Ces noms ne disent rien."
    phrase: "Nommer les cas `test1`, `test2`, qui ne décrivent rien."
---

## Définition

Les specs sont **des descriptions du comportement attendu**, écrites sous forme de tests exécutables. Elles disent ce que le code doit faire, pas comment.

## Analogie

Le cahier des charges d'une maison, mais qui vérifierait lui-même chaque pièce.

## En pratique

```javascript
const assert = require('node:assert');
const { describe, it } = require('node:test');

describe('panier', () => {
  it('part avec un total nul', () => { // phrase lisible par tous
    assert.strictEqual([].length, 0);
  });
});
```

## Pièges courants

- Nommer les cas `test1`, `test2`, qui ne décrivent rien.
- Décrire les méthodes internes au lieu du comportement.

## À retenir

- Une bonne spec se lit comme une phrase.
- Elle décrit un comportement observable.
