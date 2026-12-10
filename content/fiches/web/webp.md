---
mot: WEBP
titre: WebP
niveau: 3
voir_aussi: [POIDS, PERFORMANCE, HTML]
docs:
  - titre: MDN – Formats d'image
    url: https://developer.mozilla.org/fr/docs/Web/Media/Guides/Formats/Image_types
defis:
  - affirmation: "WebP ne gère pas la transparence."
    reponse: faux
    explication: "Il la gère, comme PNG."
    phrase: "WebP gère la transparence et l'animation."
  - affirmation: "`<picture>` propose WebP avec un format de secours."
    reponse: vrai
    explication: "Le navigateur choisit."
    phrase: "`<picture>` propose WebP avec un format de secours."
---

## Définition

**WebP** est un format d'image créé par Google, souvent **plus léger** que JPEG ou PNG à qualité égale. Il gère la transparence et l'animation. Avec `<picture>`, on le propose en premier et on garde un format de secours.

## Analogie

Une valise mieux rangée : les mêmes affaires, moins de place.

## En pratique

```html
<picture>
  <source srcset="couverture.webp" type="image/webp">
  <img src="couverture.jpg" alt="Couverture de Dune">
</picture>
```

## Pièges courants

- Convertir en WebP une image de 4000 pixels de large au lieu de la redimensionner d'abord.
- Oublier l'attribut `alt` en changeant de format.

## À retenir

- `<picture>` propose WebP avec un format de secours.
- WebP gère la transparence et l'animation.
