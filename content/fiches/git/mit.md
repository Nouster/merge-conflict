---
mot: "MIT"
titre: "Licence MIT"
niveau: 1
voir_aussi: ["LICENCE"]
docs:
  - titre: "Documentation Git – Licence MIT"
    url: https://choosealicense.com/licenses/mit/
defis:
  - affirmation: "MIT oblige à publier ses modifications."
    reponse: faux
    explication: "C'est la GPL qui l'impose."
    phrase: "Retirer la mention de copyright en réutilisant le code."
  - affirmation: "MIT vient d'une université américaine."
    reponse: vrai
    explication: "MIT permet presque tout si l'on garde la mention."
    phrase: "MIT permet presque tout si l'on garde la mention."
---

## Définition

La **licence MIT** est une licence libre **très courte et permissive** : réutilisation permise en gardant la mention de copyright.

## Analogie

Prêter une recette en demandant juste de citer son auteur.

## En pratique

```bash
gh repo create demo --public --license mit
cat LICENSE
```

## Pièges courants

- Retirer la mention de copyright en réutilisant le code.
- Croire qu'elle impose de publier ses modifications.

## À retenir

- MIT permet presque tout si l'on garde la mention.
- Elle n'oblige pas à publier les changements.
