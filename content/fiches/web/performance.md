---
mot: PERFORMANCE
titre: Performance web
niveau: 3
voir_aussi: [VITALS, POIDS, CHARGEMENT]
docs:
  - titre: MDN – Performance web
    url: https://developer.mozilla.org/fr/docs/Web/Performance
defis:
  - affirmation: "On améliore la performance en optimisant au hasard."
    reponse: faux
    explication: "On mesure d'abord, puis on corrige le plus lent."
    phrase: "On mesure d'abord, puis on corrige le point le plus lent."
  - affirmation: "Un site testé sur fibre peut être lent sur mobile."
    reponse: vrai
    explication: "Réseau et processeur sont plus faibles."
    phrase: "Un site rapide sur fibre peut être lent sur mobile."
---

## Définition

La **performance** web, c'est la vitesse à laquelle une page **s'affiche** et **réagit**. On la **mesure** d'abord (Lighthouse, Core Web Vitals, onglet Réseau), puis on attaque le plus gros problème : poids des images, cache, scripts bloquants, nombre de requêtes.

## Analogie

Un mécanicien qui branche la valise de diagnostic avant de démonter le moteur.

## En pratique

```html
<img src="photo.webp" alt="Couverture" width="400" height="600" loading="lazy">
<script src="/app.js" defer></script>
```

## Pièges courants

- Optimiser sans mesurer, et gagner quelques millisecondes là où ça ne compte pas.
- Tester seulement depuis un ordinateur puissant sur une connexion rapide.

## À retenir

- On mesure d'abord, puis on corrige le point le plus lent.
- Un site rapide sur fibre peut être lent sur mobile.
