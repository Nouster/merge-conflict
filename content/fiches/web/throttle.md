---
mot: THROTTLE
titre: "Bridage de débit"
niveau: 3
voir_aussi: [BURST, JITTER]
docs:
  - titre: "MDN – Glossaire : Throttle"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Throttle
defis:
  - affirmation: "Un serveur qui renvoie 429 Too Many Requests applique un bridage de débit."
    reponse: vrai
    explication: "Le code 429 signale un quota dépassé ; le client doit espacer ses requêtes."
    phrase: "Un 429 signale un bridage côté serveur ; le client doit espacer ses appels."
  - affirmation: "Un throttle attend le calme avant d'exécuter, comme un debounce."
    reponse: faux
    explication: "Le throttle impose un rythme régulier ; c'est le debounce qui attend le calme."
    phrase: "Confondre throttle et debounce : le debounce attend le calme, le throttle impose un rythme régulier."
---

## Définition

Un **bridage** (throttle) limite le nombre d'actions par unité de temps : on accepte un rythme maximal et on ralentit ou refuse le reste. Côté serveur, le refus prend souvent la forme d'un `429 Too Many Requests`.

## Analogie

Le péage à une seule voie, qui laisse passer une voiture à la fois même si la route en contient dix.

## En pratique

```javascript
let dernier = 0;
function onScroll() { if (Date.now() - dernier < 200) return; dernier = Date.now(); }
```

## Pièges courants

- Croire qu'un throttle ne laisse rien passer : il exécute le premier appel puis ignore les suivants pendant l'intervalle.
- Confondre throttle et debounce : le debounce attend le calme, le throttle impose un rythme régulier.

## À retenir

- Throttle : un rythme maximal, pas un arrêt total.
- Un 429 signale un bridage côté serveur ; le client doit espacer ses appels.
