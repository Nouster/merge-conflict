---
mot: PADDING
titre: Padding
niveau: 1
voir_aussi: [MEDIA, POSITION]
docs:
  - titre: MDN – Modèle de boîte
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model
defis:
  - affirmation: "Le padding se trouve à l'intérieur de la bordure, entre le contenu et son bord."
    reponse: vrai
    explication: "La marge extérieure est la margin ; le padding ferme l'espace intérieur."
    phrase: "Confondre padding et margin : le padding est à l'intérieur de la bordure, la margin à l'extérieur."
  - affirmation: "Le padding ajoute de l'espace à l'extérieur de la bordure d'une boîte."
    reponse: faux
    explication: "C'est la margin qui crée de l'espace à l'extérieur ; le padding reste à l'intérieur."
    phrase: "Croire que padding crée un espace extérieur : c'est la margin qui s'en charge."
---

## Définition

Le **padding** est l'espace **intérieur** entre le contenu d'une boîte et sa **bordure**. Il est coloré avec le fond de la boîte, contrairement à la marge (margin), qui reste à l'extérieur.

## Analogie

Le coussin d'un fauteuil : il sépare l'assise du cadre, à l'intérieur de la housse.

## En pratique

```text
button { padding: 8px 16px; }
# 8px en haut et en bas, 16px à gauche et à droite
```

## Pièges courants

- Confondre padding et margin : le padding est à l'intérieur de la bordure, la margin à l'extérieur.
- Croire que padding crée un espace extérieur : c'est la margin qui s'en charge.

## À retenir

- padding = espace intérieur, margin = espace extérieur.
- Le padding prend la couleur de fond de la boîte.
