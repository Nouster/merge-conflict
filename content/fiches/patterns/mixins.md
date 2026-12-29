---
mot: MIXINS
titre: Mixins
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Mixins
  url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends#mix-ins
defis:
- affirmation: Un mixin partage des méthodes entre des classes sans classe mère commune.
  reponse: vrai
  explication: Un mixin ajoute du comportement.
  phrase: Un mixin ajoute du comportement.
- affirmation: Deux mixins aux méthodes de même nom s'additionnent sans conflit.
  reponse: faux
  explication: Éviter les collisions, la dernière méthode écrase les autres.
  phrase: 'Empiler des mixins aux noms identiques : éviter les collisions, la dernière méthode écrase les autres.'
---

## Définition

Un mixin est **un ensemble de méthodes qu'on ajoute à des classes sans en faire leur classe mère**. Il partage un comportement entre des classes sans lien de famille.

## Analogie

Des accessoires clipsables qu'on fixe sur des sacs de modèles différents.

## En pratique

```javascript
const canLog = { log() { return "log " + this.name; } };
class User { name = "Sam"; }
Object.assign(User.prototype, canLog); // mélange le comportement
console.log(new User().log());
```

## Pièges courants

- Empiler des mixins aux noms identiques : éviter les collisions, la dernière méthode écrase les autres.
- Y cacher un état partagé : garder les mixins centrés sur le comportement.

## À retenir

- Un mixin ajoute du comportement.
- Il évite une hiérarchie d'héritage forcée.
