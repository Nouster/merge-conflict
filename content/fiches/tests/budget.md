---
mot: BUDGET
titre: Budget (performance, erreurs)
niveau: 2
voir_aussi: [SLO, LOAD, RATE, QUALITY]
docs:
  - titre: web.dev – Performance budgets
    url: https://web.dev/articles/performance-budgets-101
defis:
  - affirmation: "Un budget se vérifie automatiquement pour être respecté."
    reponse: vrai
    explication: "Sans contrôle, il dérive."
    phrase: "Un budget se vérifie automatiquement pour être respecté."
  - affirmation: "Relever le plafond à chaque dépassement est la bonne pratique."
    reponse: faux
    explication: "Le budget ne contraint alors plus rien."
    phrase: "Relever le plafond à chaque dépassement."
---

## Définition

Un budget est **un plafond décidé à l'avance** : poids, temps de chargement ou taux d'erreurs. Le pipeline ou l'équipe réagit quand il est consommé.

## Analogie

Une enveloppe de courses : quand elle est vide, on arrête d'acheter.

## En pratique

```javascript
const assert = require('node:assert');

const budgetKo = 200;
const poidsKo = 180;

assert.ok(poidsKo <= budgetKo, 'budget dépassé'); // la CI échoue sinon
```

## Pièges courants

- Fixer un budget sans le vérifier automatiquement.
- Relever le plafond à chaque dépassement.

## À retenir

- Un budget se vérifie automatiquement pour être respecté.
- Le contrôler en continu.
