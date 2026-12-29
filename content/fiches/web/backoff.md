---
mot: BACKOFF
titre: Backoff exponentiel
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Backoff exponentiel
  url: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
defis:
- affirmation: Un aléa évite que les clients réessaient tous au même instant.
  reponse: vrai
  explication: L'attente s'allonge à chaque nouvel échec.
  phrase: L'attente s'allonge à chaque nouvel échec.
- affirmation: Après un échec, mieux vaut réessayer immédiatement en boucle.
  reponse: faux
  explication: Espacer les essais et en limiter le nombre.
  phrase: 'Réessayer immédiatement en boucle : espacer les essais et en limiter le nombre.'
---

## Définition

Le backoff est **l'attente croissante entre deux tentatives** après un échec. Il laisse au service le temps de se rétablir au lieu de l'assaillir.

## Analogie

Rappeler un ami qui ne répond pas, après une minute puis deux puis quatre.

## En pratique

```javascript
const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));
for (let essai = 0; essai < 5; essai++) {
  const res = await fetch('/api/data');
  if (res.status !== 429) break;
  await pause(1000 * 2 ** essai + Math.random() * 100); // délai doublé plus un aléa
}
```

## Pièges courants

- Réessayer immédiatement en boucle : espacer les essais et en limiter le nombre.
- Donner le même délai à tous les clients : ajouter un aléa pour éviter qu'ils reviennent ensemble.

## À retenir

- L'attente s'allonge à chaque nouvel échec.
- Limiter le nombre d'essais et respecter Retry-After.
