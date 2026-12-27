---
mot: AVIF
titre: "Format d'image AV1"
niveau: 3
voir_aussi: [MINIFY]
docs:
  - titre: "MDN – Types d'images"
    url: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types
defis:
  - affirmation: "AVIF compresse mieux que JPEG et WebP à qualité égale, grâce au codec AV1."
    reponse: vrai
    explication: "Le texte de la fiche le dit : AVIF compresse mieux que JPEG et WebP à qualité égale, grâce au codec AV1."
    phrase: "AVIF compresse mieux que JPEG et WebP à qualité égale, grâce au codec AV1."
  - affirmation: "AVIF est un format de son, comme MP3."
    reponse: faux
    explication: "C'est un format d'image, fondé sur le codec vidéo AV1."
    phrase: "Oublier l'image de repli : sans `img`, un navigateur qui ne lit pas AVIF n'affiche rien."
---

## Définition

**AVIF** est un format d'image qui compresse mieux que JPEG et WebP à qualité égale, en s'appuyant sur le codec vidéo AV1. Il gère la transparence et l'animation.

## Analogie

Une valise mieux rangée : pour le même contenu, elle prend moins de place.

## En pratique

```html
<picture>
  <source srcset="photo.avif" type="image/avif">
  <img src="photo.jpg" alt="Un port au coucher du soleil">
</picture>
```

## Pièges courants

- Oublier l'image de repli : sans `img`, un navigateur qui ne lit pas AVIF n'affiche rien.
- Croire qu'AVIF est toujours plus lourd que JPEG : il est souvent plus léger, mais son encodage est plus lent.

## À retenir

- AVIF compresse mieux que JPEG et WebP à qualité égale, grâce au codec AV1.
- Dans `picture`, la balise `source` de type AVIF est lue avant l'image de repli.
