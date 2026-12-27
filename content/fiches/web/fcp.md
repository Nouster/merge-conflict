---
mot: "FCP"
titre: "First Contentful Paint"
niveau: 3
voir_aussi: [CLS, HINT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/First_contentful_paint
defis:
  - reponse: vrai
    affirmation: "Le FCP mesure le premier contenu visible, pas la fin du chargement."
    explication: "Il s'arrête dès qu'un premier élément apparaît."
    phrase: "Le FCP mesure le premier contenu visible, pas la fin du chargement."
  - reponse: faux
    affirmation: "Le FCP mesure le moment où la page devient utilisable."
    explication: "Google considère un FCP bon en dessous de 1,8 seconde."
    phrase: "Google considère un FCP bon en dessous de 1,8 seconde."
---

## Définition

Le **First Contentful Paint** est l'instant où le premier contenu (texte, image, canvas) apparaît à l'écran. C'est la première trace visible pour l'utilisateur.

## Analogie

Le premier signe de vie d'un restaurant : la porte s'ouvre, même si la cuisine n'est pas prête.

## En pratique

```text
First Contentful Paint    1,2 s
Largest Contentful Paint  2,4 s
```

## Pièges courants

- Un FCP court peut venir d'un élément vide ou décoratif, sans contenu utile.
- Le FCP ne mesure pas quand la page devient utilisable : c'est le rôle d'autres métriques.

## À retenir

- Le FCP mesure le premier contenu visible, pas la fin du chargement.
- Google considère un FCP bon en dessous de 1,8 seconde.
