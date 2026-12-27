---
mot: GRID
titre: Grille CSS
niveau: 1
voir_aussi: [FLEX, FLOAT]
docs:
  - titre: MDN – Grilles CSS
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids
defis:
  - affirmation: "CSS grid gère les lignes et les colonnes en même temps."
    reponse: vrai
    explication: "C'est une mise en page à deux dimensions, là où flexbox gère un axe à la fois."
    phrase: "Penser que grid ne sert qu'à une ligne : il organise lignes et colonnes ensemble."
  - affirmation: "Pour créer une grille, il suffit de mettre float sur chaque enfant."
    reponse: faux
    explication: "On active une grille avec display: grid sur le conteneur."
    phrase: "Croire qu'on crée une grille avec float : il faut display: grid sur le conteneur."
---

## Définition

La **grille CSS** (grid) organise les éléments en **lignes et colonnes** à la fois : c'est une mise en page à **deux dimensions**. On l'active avec display: grid sur le conteneur.

## Analogie

Un tableau de cases : on range chaque élément dans une case, selon sa ligne et sa colonne.

## En pratique

```text
.galerie { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
# Deux colonnes de même largeur, espacées de 8px
```

## Pièges courants

- Penser que grid ne sert qu'à une ligne : il organise lignes et colonnes ensemble.
- Croire qu'on crée une grille avec float : il faut display: grid sur le conteneur.

## À retenir

- grid = lignes et colonnes à la fois.
- Un conteneur passe en display: grid.
