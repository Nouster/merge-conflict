---
mot: LEAKAGE
titre: "Fuite entre données ou tests (leakage)"
niveau: 3
voir_aussi: [FLAKY, ISOLATE, SHUFFLE, STATE]
docs:
  - titre: "pytest – Flaky tests"
    url: https://docs.pytest.org/en/stable/explanation/flaky.html
defis:
  - affirmation: "Un score excellent peut venir de données mal séparées."
    reponse: vrai
    explication: "La fuite gonfle le résultat."
    phrase: "Se fier à un score excellent sans vérifier la séparation des données."
  - affirmation: "Laisser un état global modifié est sans risque pour la suite."
    reponse: faux
    explication: "Le test suivant peut en dépendre."
    phrase: "Laisser un état global modifié après un test."
---

## Définition

Il y a fuite quand **une information passe là où elle devrait être isolée** : un état d'un test à l'autre, ou des données de test dans l'entraînement d'un modèle.

## Analogie

Un élève qui a vu le sujet avant l'examen : sa note ne dit plus rien de son niveau.

## En pratique

```javascript
let panier = [];

beforeEach(() => {
  panier = []; // sans cette remise à zéro, l'état fuit
});

test('ajoute un article', () => {
  panier.push('livre');
  expect(panier).toHaveLength(1);
});
```

## Pièges courants

- Se fier à un score excellent sans vérifier la séparation des données.
- Laisser un état global modifié après un test.

## À retenir

- Chaque test repart d'un état neuf.
- Un résultat trop beau mérite une enquête.
