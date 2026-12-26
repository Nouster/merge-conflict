---
mot: FLOAT
titre: Float
niveau: 1
voir_aussi: [FLEX, GRID]
docs:
  - titre: MDN – Les floats en CSS
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Floats
defis:
  - affirmation: "Avec float, le texte qui suit s'écoule autour de l'élément flotté."
    reponse: vrai
    explication: "Le contenu en ligne contourne le bloc flotté, ce qui permet l'habillage."
    phrase: "Penser que float sert à tout aligner : c'est un outil ancien, prévu pour habiller un texte autour d'une image."
  - affirmation: "float est aujourd'hui la méthode recommandée pour créer des colonnes de page."
    reponse: faux
    explication: "Flexbox et grid sont plus adaptés pour les mises en page complètes."
    phrase: "Utiliser float pour toute la mise en page : flex et grid sont plus adaptés aux structures complètes."
---

## Définition

La propriété **float** pousse un élément vers le bord gauche ou droit de son conteneur, et le texte qui suit s'écoule **autour** de lui. C'est un outil d'habillage, né avant flexbox et grid.

## Analogie

Une photo épinglée au bord d'une page de journal : le texte se range autour d'elle.

## En pratique

```text
img.photo { float: left; margin-right: 12px; }
# Le texte suivant s'écoule à droite de la photo
```

## Pièges courants

- Penser que float sert à tout aligner : c'est un outil ancien, prévu pour habiller un texte autour d'une image.
- Utiliser float pour toute la mise en page : flex et grid sont plus adaptés aux structures complètes.

## À retenir

- float = le bloc se range sur un bord, le texte l'entoure.
- Pour une mise en page entière, préférer flex ou grid.
