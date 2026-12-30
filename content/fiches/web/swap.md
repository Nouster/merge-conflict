---
mot: "SWAP"
titre: "Échange de valeurs"
niveau: 3
voir_aussi: [SPLITTING, SHAKING]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
defis:
  - reponse: vrai
    affirmation: "La déstructuration échange deux variables sans variable temporaire."
    explication: "C'est une affectation qui lit les deux valeurs avant d'écrire."
    phrase: "La déstructuration échange deux variables sans variable temporaire."
  - reponse: faux
    affirmation: "L'échange par déstructuration exige une variable temporaire."
    explication: "Une affectation à une `const` provoque une erreur."
    phrase: "Une affectation à une `const` provoque une erreur."
---

## Définition

Un **échange** en JavaScript inverse deux valeurs sans variable temporaire. La déstructuration rend cette opération courte et lisible.

## Analogie

Comme échanger deux places à table, sans demander à quelqu'un de se lever.

## En pratique

```javascript
let a = 'HTML';
let b = 'CSS';
[a, b] = [b, a];
```

## Pièges courants

- Sans variable déclarée avec `let`, l'affectation échoue en mode strict.
- Un échange par déstructuration ne fonctionne pas avec des `const` déjà déclarées.

## À retenir

- La déstructuration échange deux variables sans variable temporaire.
- Une affectation à une `const` provoque une erreur.
