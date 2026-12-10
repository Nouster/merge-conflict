---
mot: HTML
titre: HTML
niveau: 1
voir_aussi: [DOM, CSS, LIEN]
docs:
  - titre: MDN – HTML
    url: https://developer.mozilla.org/fr/docs/Web/HTML
defis:
  - affirmation: "HTML est un langage de programmation."
    reponse: faux
    explication: "C'est un langage de balises : il décrit, il ne calcule pas."
    phrase: "HTML est un langage de balises : il décrit la structure, il ne calcule pas."
  - affirmation: "Une balise mal fermée n'empêche pas la page de s'afficher."
    reponse: vrai
    explication: "Le navigateur corrige comme il peut."
    phrase: "Compter sur le navigateur pour corriger les balises mal fermées : chacun corrige à sa façon."
---

## Définition

**HTML** décrit la **structure** d'une page avec des balises : `<h1>` pour un titre, `<p>` pour un paragraphe, `<a>` pour un lien. C'est un langage **de balises**, pas de programmation : il dit ce que sont les éléments, pas comment calculer.

## Analogie

Le plan d'une maison : il dit où sont les pièces, pas de quelle couleur sont les murs.

## En pratique

```html
<h1>Mes livres</h1>
<p>Voici ma <a href="/liste">liste</a>.</p>
```

## Pièges courants

- Choisir une balise pour son apparence (`<h1>` pour écrire gros) au lieu de son sens.
- Compter sur le navigateur pour corriger les balises mal fermées : chacun corrige à sa façon.

## À retenir

- HTML est un langage de balises : il décrit la structure, il ne calcule pas.
- Le navigateur tolère les erreurs, mais chacun les corrige à sa façon.
