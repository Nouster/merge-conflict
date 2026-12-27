---
mot: "JANK"
titre: "Jank"
niveau: 3
voir_aussi: [FRAMERATE, REFLOW]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Jank
defis:
  - reponse: vrai
    affirmation: "Une image qui dépasse le budget de 16,7 ms à 60 images par seconde provoque un jank."
    explication: "À 60 images par seconde, le budget est de 16,7 ms."
    phrase: "Une image qui dépasse le budget de 16,7 ms à 60 images par seconde provoque un jank."
  - reponse: faux
    affirmation: "Un calcul JS long ne peut jamais provoquer de saccades."
    explication: "Il bloque le fil principal et provoque des saccades."
    phrase: "Un calcul JS long bloque le fil principal et provoque des saccades."
---

## Définition

Le **jank** est un à-coup visible : une animation ou un scroll saccadé, parce que le navigateur n'a pas produit une image à temps.

## Analogie

Comme une vidéo qui saute des images : le mouvement est là, mais il se hache.

## En pratique

```javascript
let last = 0;
const frame = (now) => {
  if (now - last > 17) console.warn('image lente', now - last);
  last = now;
  requestAnimationFrame(frame);
};
```

## Pièges courants

- Mesurer une seule image ne suffit pas : il faut regarder la durée sur plusieurs images.
- Un jank peut venir d'un calcul JS long, pas seulement du rendu CSS.

## À retenir

- Une image qui dépasse le budget de 16,7 ms à 60 images par seconde provoque un jank.
- Un calcul JS long bloque le fil principal et provoque des saccades.
