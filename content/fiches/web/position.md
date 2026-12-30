---
mot: POSITION
titre: Position
niveau: 1
voir_aussi: [ZINDEX, DISPLAY]
docs:
  - titre: MDN – Positionnement en CSS
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Positioning
defis:
  - affirmation: "Une position absolute place l'élément par rapport à son ancêtre positionné le plus proche."
    reponse: vrai
    explication: "Sans ancêtre positionné, il se réfère à la page entière."
    phrase: "Croire que absolute se place toujours par rapport à la page : il suit l'ancêtre positionné le plus proche."
  - affirmation: "La valeur par défaut de position est absolute."
    reponse: faux
    explication: "La valeur par défaut est static : l'élément suit simplement le flux normal."
    phrase: "Penser que position est absolute par défaut : la valeur initiale est static."
---

## Définition

La propriété **position** choisit comment un élément est placé : **static** (le flux normal, valeur par défaut), **relative** (décalé par rapport à sa place), **absolute** ou **fixed** (sorti du flux).

## Analogie

Un post-it collé sur un dossier : il se place par rapport au dossier, sans changer la pile de papiers.

## En pratique

```text
.badge { position: absolute; top: 0; right: 0; }
# Le badge se place dans le coin de son parent positionné
```

## Pièges courants

- Croire que absolute se place toujours par rapport à la page : il suit l'ancêtre positionné le plus proche.
- Penser que position est absolute par défaut : la valeur initiale est static.

## À retenir

- static est la valeur par défaut.
- absolute et fixed sortent l'élément du flux.
