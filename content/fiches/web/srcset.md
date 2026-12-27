---
mot: "SRCSET"
titre: "srcset"
niveau: 3
voir_aussi: [SPRITE, FCP]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
defis:
  - reponse: vrai
    affirmation: "Le navigateur choisit l'image selon la largeur utile et la densité d'écran."
    explication: "Il ne télécharge qu'une seule version."
    phrase: "Le navigateur choisit l'image selon la largeur utile et la densité d'écran."
  - reponse: faux
    affirmation: "`srcset` redimensionne l'image côté serveur à chaque visite."
    explication: "`srcset` fournit des fichiers de tailles déjà prêtes."
    phrase: "`sizes` indique la largeur affichée, pour que le choix soit juste."
---

## Définition

L'attribut **srcset** de `<img>` liste plusieurs versions d'une image avec leur largeur réelle en `w`. Le navigateur choisit celle qui convient à la taille affichée et à la densité d'écran.

## Analogie

Un menu avec plusieurs tailles de portion : on prend celle qui correspond à sa faim.

## En pratique

```html
<img src="photo-960.jpg"
     srcset="photo-480.jpg 480w, photo-960.jpg 960w"
     sizes="(max-width: 600px) 480px, 960px"
     alt="Vue du port">
```

## Pièges courants

- Sans `sizes`, le navigateur suppose que l'image occupe toute la largeur de la fenêtre.
- `srcset` ne redimensionne pas l'image : il fournit des fichiers de tailles déjà prêtes.

## À retenir

- Le navigateur choisit l'image selon la largeur utile et la densité d'écran.
- `sizes` indique la largeur affichée, pour que le choix soit juste.
