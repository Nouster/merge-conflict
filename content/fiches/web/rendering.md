---
mot: RENDERING
titre: Rendu
niveau: 1
voir_aussi: [DISPLAY, TREE]
docs:
  - titre: MDN – Moteur de rendu
    url: https://developer.mozilla.org/en-US/docs/Glossary/Engine/Rendering
defis:
  - affirmation: "Le rendu peut recalculer la mise en page quand le DOM change."
    reponse: vrai
    explication: "Ce recalcul, appelé reflow, coûte cher quand il se répète souvent."
    phrase: "Modifier le DOM sans précaution : chaque changement peut forcer un recalcul coûteux de la mise en page."
  - affirmation: "Le rendu ne dépend jamais du CSS, seulement du HTML."
    reponse: faux
    explication: "Le CSS fait partie des entrées du rendu : sans lui, la mise en forme ne s'applique pas."
    phrase: "Croire que le rendu ignore le CSS : la mise en forme en fait partie."
---

## Définition

Le **rendu** est l'ensemble des étapes où le navigateur transforme le HTML, le CSS et le JavaScript en **pixels** à l'écran : il construit l'arbre DOM et le CSS, calcule la **mise en page**, puis dessine.

## Analogie

Un chef qui suit une recette et dresse l'assiette : rien n'est servi tant que le dressage n'est pas fini.

## En pratique

```text
HTML + CSS → DOM + CSSOM → mise en page (layout)
→ dessin (paint) → composition à l'écran
```

## Pièges courants

- Modifier le DOM sans précaution : chaque changement peut forcer un recalcul coûteux de la mise en page.
- Croire que le rendu ignore le CSS : la mise en forme en fait partie.

## À retenir

- Le rendu transforme le code en pixels.
- Un changement du DOM peut déclencher un recalcul.
