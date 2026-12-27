---
mot: LCP
titre: "LCP : plus grand élément affiché"
niveau: 3
voir_aussi: [TBT, REALTIME]
docs:
  - titre: "MDN – Glossaire : Largest Contentful Paint"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Largest_Contentful_Paint
defis:
  - affirmation: "Le LCP est considéré bon lorsqu'il reste sous 2,5 secondes."
    reponse: vrai
    explication: "2,5 secondes est le seuil « bon » des Core Web Vitals pour le LCP."
    phrase: "Google vise moins de 2,5 secondes pour un LCP bon."
  - affirmation: "Le LCP ne peut être qu'une image, jamais un bloc de texte."
    reponse: faux
    explication: "Un bloc de texte peut être l'élément le plus grand et donc le LCP."
    phrase: "Croire que le LCP ne concerne que les images : un bloc de texte peut aussi être l'élément mesuré."
---

## Définition

Le **LCP** (Largest Contentful Paint) mesure le moment où le plus grand élément visible de la page finit son affichage : image, bloc de texte ou vignette de vidéo. Google le considère bon sous 2,5 secondes.

## Analogie

Le plat principal d'un repas : on juge le service à l'arrivée de la pièce la plus grosse, pas des amuse-bouches.

## En pratique

```html
<link rel="preload" as="image" href="/hero.webp">
<img src="/hero.webp" width="1200" height="600" fetchpriority="high" alt="Bannière">
```

## Pièges courants

- Croire que le LCP ne concerne que les images : un bloc de texte peut aussi être l'élément mesuré.
- Lazy-loader l'image principale : elle retarde le LCP, car elle n'est chargée qu'au besoin.

## À retenir

- Le LCP suit le plus grand élément visible au chargement.
- Google vise moins de 2,5 secondes pour un LCP bon.
