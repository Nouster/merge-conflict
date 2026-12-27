---
mot: "MEMOIZE"
titre: "Mémoïsation"
niveau: 3
voir_aussi: [FRESH, SPA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Memoization
defis:
  - reponse: vrai
    affirmation: "Une fonction pure renvoie toujours le même résultat pour les mêmes arguments."
    explication: "C'est ce qui rend le cache sûr."
    phrase: "Une fonction pure renvoie toujours le même résultat pour les mêmes arguments."
  - reponse: faux
    affirmation: "Une fonction aléatoire peut être mémoïsée sans risque."
    explication: "Le cache renverrait toujours la même valeur, ce qui fausse le résultat."
    phrase: "Le cache se compare aux arguments : un argument différent déclenche un calcul."
---

## Définition

La **mémoïsation** garde le résultat d'une fonction pure pour chaque jeu d'arguments déjà vu. Un second appel identique renvoie la valeur stockée sans rien recalculer.

## Analogie

Comme une calculatrice qui garde en mémoire les réponses déjà calculées.

## En pratique

```javascript
const cache = new Map();
function carre(n) {
  if (!cache.has(n)) cache.set(n, n * n);
  return cache.get(n);
}
```

## Pièges courants

- Une fonction avec effets de bord ou aléatoire ne doit pas être mémoïsée.
- Le cache grossit sans limite si les arguments sont très variés.

## À retenir

- Une fonction pure renvoie toujours le même résultat pour les mêmes arguments.
- Le cache se compare aux arguments : un argument différent déclenche un calcul.
