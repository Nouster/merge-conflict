---
mot: SETUP
titre: "Setup (préparation)"
niveau: 1
voir_aussi: [TEARDOWN, AFTEREACH, TEST]
docs:
  - titre: "pytest – Fixtures"
    url: https://docs.pytest.org/en/stable/how-to/fixtures.html
defis:
  - affirmation: "Un état neuf par test évite les dépendances."
    reponse: vrai
    explication: "L'ordre des tests n'a alors plus d'effet."
    phrase: "Un état neuf par test évite les dépendances."
  - affirmation: "Une grosse préparation commune rend chaque test plus facile à comprendre."
    reponse: faux
    explication: "On ne comprend plus le test."
    phrase: "Mettre trop de préparation commune : on ne comprend plus le test."
---

## Définition

Le **setup** est la **préparation exécutée avant un test** : objets, données, connexions. Il donne à chaque test le même point de départ.

## Analogie

Mettre la table avant le repas, à chaque fois de la même façon.

## En pratique

```javascript
let panier;
beforeEach(() => {
  panier = []; // setup : état neuf avant chaque test
});
test('ajouter', () => {
  panier.push('livre');
  expect(panier).toHaveLength(1);
});
```

## Pièges courants

- Partager un objet modifié entre les tests sans le recréer.
- Mettre trop de préparation commune : on ne comprend plus le test.

## À retenir

- Setup = préparer un état connu.
- Un état neuf par test évite les dépendances.
