---
mot: IFRAME
titre: iframe
niveau: 3
voir_aussi: []
docs:
- titre: Documentation iframe
  url: https://developer.mozilla.org/fr/docs/Web/HTML/Element/iframe
defis:
- affirmation: Une page d'une autre origine reste isolée de la page parente.
  reponse: vrai
  explication: L'attribut sandbox restreint ce que la page intégrée peut faire.
  phrase: L'attribut sandbox restreint ce que la page intégrée peut faire.
- affirmation: La page parente peut lire librement le contenu d'une iframe d'une autre origine.
  reponse: faux
  explication: Il faut échanger avec postMessage.
  phrase: 'Croire que la page parente peut lire une iframe d''une autre origine : il faut échanger avec postMessage.'
---

## Définition

L'iframe est **un élément qui affiche une autre page dans la page courante**. Chaque document reste isolé, ce qui permet d'intégrer vidéos, cartes ou paiements.

## Analogie

Une fenêtre dans un mur, on voit la pièce voisine sans pouvoir toucher à ses meubles.

## En pratique

```html
<iframe
  src="https://exemple.com/carte"
  title="Plan d'accès"
  sandbox="allow-scripts"> <!-- restreint les droits de la page intégrée -->
</iframe>
```

## Pièges courants

- Croire que la page parente peut lire une iframe d'une autre origine : il faut échanger avec postMessage.
- Combiner allow-scripts et allow-same-origin sur une page de même origine : la page intégrée peut alors retirer son bac à sable.

## À retenir

- L'attribut sandbox restreint ce que la page intégrée peut faire.
- Un attribut title aide les lecteurs d'écran.
