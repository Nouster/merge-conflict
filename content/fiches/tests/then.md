---
mot: THEN
titre: "Then"
niveau: 1
voir_aussi: [ACT, ASSERT, EXPECTED]
docs:
  - titre: "Cucumber – Référence Gherkin"
    url: https://cucumber.io/docs/gherkin/reference/
defis:
  - affirmation: "`Then` vient après le contexte et l'action."
    reponse: vrai
    explication: "L'ordre est Given, When, Then."
    phrase: "`Then` contrôle ce qui est observable."
  - affirmation: "Le `Then` est l'endroit où l'on déclenche l'action testée."
    reponse: faux
    explication: "L'action se place dans le `When`."
    phrase: "Agir encore dans le `Then` : il ne devrait contenir que des vérifications."
---

## Définition

`Then` est la troisième étape d'un scénario `Given / When / Then` : **la vérification du résultat**. Cette découpe rend un test lisible comme une petite histoire.

## Analogie

En cuisine : on réunit les ingrédients, on cuit, puis on goûte. Goûter, c'est le `Then`.

## En pratique

```javascript
test('ajoute un article au panier', () => {
  // Given : un panier vide
  const panier = [];
  // When : on ajoute un article
  panier.push('livre');
  // Then : on vérifie le résultat
  expect(panier).toHaveLength(1);
});
```

## Pièges courants

- Agir encore dans le `Then` : il ne devrait contenir que des vérifications.
- Confondre avec `promise.then()`, qui enchaîne du code asynchrone en JavaScript.

## À retenir

- `Then` contrôle ce qui est observable.
- Il suit `Given` (contexte) et `When` (action).
