---
mot: BUG
titre: Bug
niveau: 1
voir_aussi: [ERROR, CRASH]
docs:
  - titre: MDN – Déboguer du JavaScript
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript
defis:
  - affirmation: "Un bug peut produire un résultat faux sans aucune erreur affichée."
    reponse: vrai
    explication: "Le programme tourne sans signaler d'échec, mais son résultat est incorrect."
    phrase: "Croire qu'un programme sans erreur affichée est sans bug : le comportement reste faux."
  - affirmation: "Un bug est forcément un message d'erreur affiché à l'écran."
    reponse: faux
    explication: "Le message est un signal ; le bug est la cause du comportement."
    phrase: "Corriger le symptôme sans trouver la cause : le bug revient ailleurs."
---

## Définition

Un **bug** est un défaut dans un programme qui le fait se comporter autrement que prévu. L'erreur est le signal visible ; le bug est la cause qui le produit.

## Analogie

Une fuite dans un tuyau : l'eau qui coule est le symptôme, la fuite est la cause.

## En pratique

```javascript
const prix = "10";
console.log(prix + 5); // "105" : bug, on attendait 15
```

## Pièges courants

- Corriger le symptôme sans trouver la cause : le bug revient ailleurs.
- Croire qu'un programme sans erreur affichée est sans bug : le comportement reste faux.

## À retenir

- Un bug est une cause, une erreur un signal.
- Reproduire le bug est la première étape pour le corriger.
