---
mot: SEO
titre: SEO (référencement naturel)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation SEO (référencement naturel)
  url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
defis:
- affirmation: Chaque page gagne à avoir son propre titre.
  reponse: vrai
  explication: Des liens avec href aident les moteurs à découvrir les pages.
  phrase: Des liens avec href aident les moteurs à découvrir les pages.
- affirmation: Un bouton sans href suffit aux robots pour découvrir une page.
  reponse: faux
  explication: De vrais liens avec href permettent aux robots de suivre les pages.
  phrase: 'Naviguer avec des boutons et du script seul : de vrais liens avec href permettent aux robots de suivre les pages.'
---

## Définition

Le SEO regroupe **les pratiques qui aident les moteurs à explorer, comprendre et classer une page**. Il compte parce qu'une page introuvable n'est pas visitée.

## Analogie

Une boutique avec une enseigne claire et des rayons étiquetés, que le guide touristique peut décrire facilement.

## En pratique

```html
<head>
  <title>Recette des crêpes</title> <!-- titre affiché dans les résultats -->
  <meta name="description" content="Des crêpes en 20 minutes.">
</head>
<a href="/recettes">Toutes les recettes</a>
```

## Pièges courants

- Naviguer avec des boutons et du script seul : de vrais liens avec href permettent aux robots de suivre les pages.
- Donner le même titre à toutes les pages : chacune doit avoir un titre qui décrit son contenu.

## À retenir

- Des liens avec href aident les moteurs à découvrir les pages.
- Un titre et une description clairs par page.
