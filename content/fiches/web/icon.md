---
mot: ICON
titre: Icône de site
niveau: 1
voir_aussi: [ALT, DOCTYPE]
docs:
  - titre: MDN – Favicon
    url: https://developer.mozilla.org/en-US/docs/Glossary/Favicon
defis:
  - affirmation: "La petite image de l'onglet d'un site se déclare dans l'en-tête de la page."
    reponse: vrai
    explication: "Une balise link de type icon, placée dans head, indique le fichier à utiliser."
    phrase: "Mettre l'icône dans le corps de la page : elle se déclare dans l'en-tête, pas dans body."
  - affirmation: "Une icône de site doit être décrite avec un attribut alt sur une balise img."
    reponse: faux
    explication: "Elle se déclare avec link rel icon dans head ; alt ne sert pas à cela."
    phrase: "Croire que l'icône de l'onglet passe par une balise img : elle se déclare dans head."
---

## Définition

Une **icône** de site, ou favicon, est la petite image affichée dans l'**onglet** du navigateur. Elle se déclare avec une balise link de type **icon**, placée dans l'**en-tête** de la page.

## Analogie

L'écusson d'une équipe sur le maillot : il identifie le site au premier coup d'œil, dans la rangée des onglets.

## En pratique

```html
<head>
  <link rel="icon" href="/favicon.png">
</head>
```

## Pièges courants

- Mettre l'icône dans le corps de la page : elle se déclare dans l'en-tête, pas dans body.
- Croire que l'icône de l'onglet passe par une balise img : elle se déclare dans head.

## À retenir

- L'icône de site se déclare dans head.
- Elle apparaît dans l'onglet du navigateur.
