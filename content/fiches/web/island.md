---
mot: "ISLAND"
titre: "Architecture en îlots"
niveau: 3
voir_aussi: [SSG, SPA]
docs:
  - titre: Documentation officielle
    url: https://docs.astro.build/
defis:
  - reponse: vrai
    affirmation: "Une page en îlots envoie peu de JavaScript, car seules les zones interactives en chargent."
    explication: "Le reste de la page reste du HTML pur."
    phrase: "Une page en îlots envoie peu de JavaScript, car seules les zones interactives en chargent."
  - reponse: faux
    affirmation: "Chaque îlot doit forcément charger tout le JavaScript du site."
    explication: "Les îlots chargent chacun leur propre JavaScript, seulement si nécessaire."
    phrase: "Le HTML statique s'affiche immédiatement, sans attendre le JavaScript."
---

## Définition

L'**architecture en îlots** garde une page en HTML statique et ne rend interactives que les zones qui en ont besoin : chaque îlot charge son propre JavaScript.

## Analogie

Comme une île dans une mer calme : seul l'îlot bouge, le reste reste figé.

## En pratique

```html
<h1>Recettes</h1>
<p>Texte statique, aucun JavaScript.</p>
<recipe-search client:load></recipe-search>
```

## Pièges courants

- Chaque îlot est un point d'entrée JavaScript : en trop grand nombre, le gain disparaît.
- Un îlot ne partage pas son état avec les autres sans mécanisme dédié.

## À retenir

- Une page en îlots envoie peu de JavaScript, car seules les zones interactives en chargent.
- Le HTML statique s'affiche immédiatement, sans attendre le JavaScript.
