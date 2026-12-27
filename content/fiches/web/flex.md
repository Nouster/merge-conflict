---
mot: FLEX
titre: Flexbox
niveau: 1
voir_aussi: [GRID, FLOAT]
docs:
  - titre: MDN – Disposition flexbox
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox
defis:
  - affirmation: "Flexbox répartit les éléments enfants sur un seul axe à la fois."
    reponse: vrai
    explication: "Une ligne ou une colonne à la fois ; grid gère les deux axes ensemble."
    phrase: "Penser que flexbox gère une grille à deux dimensions : il organise un seul axe à la fois."
  - affirmation: "Flexbox ne permet jamais aux éléments enfants de s'étirer ou de se réduire."
    reponse: faux
    explication: "Justement, flexbox sert à répartir l'espace restant entre les enfants."
    phrase: "Croire que flexbox fige les tailles : les enfants peuvent s'étirer ou se réduire selon l'espace."
---

## Définition

**Flexbox** est un mode de mise en page CSS où les enfants d'un conteneur se disposent sur un **axe** (ligne ou colonne), puis se partagent l'espace restant. Il gère un seul axe à la fois.

## Analogie

Des voyageurs dans un train qui se serrent ou s'étalent selon les places libres dans le wagon.

## En pratique

```text
.menu { display: flex; gap: 8px; }
# Les enfants de .menu sont alignés en ligne, espacés de 8px
```

## Pièges courants

- Penser que flexbox gère une grille à deux dimensions : il organise un seul axe à la fois.
- Croire que flexbox fige les tailles : les enfants peuvent s'étirer ou se réduire selon l'espace.

## À retenir

- Flexbox = une ligne ou une colonne, un axe à la fois.
- Pour une grille à deux dimensions, préférer grid.
