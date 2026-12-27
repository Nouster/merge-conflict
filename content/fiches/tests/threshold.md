---
mot: THRESHOLD
titre: "Seuil (threshold)"
niveau: 3
voir_aussi: [COVERAGE, SCREENSHOT, BUDGET, FAIL]
docs:
  - titre: "Jest – Configuration"
    url: https://jestjs.io/docs/configuration
defis:
  - affirmation: "Un seuil permet à la CI d'appliquer seule une règle de qualité."
    reponse: vrai
    explication: "La comparaison est automatique."
    phrase: "Un seuil automatise une règle de qualité."
  - affirmation: "Atteindre le seuil dispense de relire les tests."
    reponse: faux
    explication: "Un seuil ne juge pas la valeur des assertions."
    phrase: "Il complète la relecture, il ne la remplace pas."
---

## Définition

Un **threshold** est un **seuil qui transforme une mesure en succès ou en échec**. La CI refuse par exemple un changement si la couverture passe sous la valeur fixée.

## Analogie

La toise d'un manège : en dessous du trait, on ne monte pas.

## En pratique

```javascript
const config = {
  coverageThreshold: {
    global: { lines: 80, branches: 70 }, // Jest échoue en dessous
  },
};

module.exports = config;
```

## Pièges courants

- Fixer 100 % et pousser l'équipe à écrire des tests sans assertions.
- Baisser le seuil à chaque échec.

## À retenir

- Un seuil automatise une règle de qualité.
- Il complète la relecture, il ne la remplace pas.
