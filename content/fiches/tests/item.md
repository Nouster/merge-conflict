---
mot: ITEM
titre: "Élément d'une collection"
niveau: 1
voir_aussi: [ARRAY, LENGTH, COUNT, LOOP]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Le premier élément d'un tableau a l'indice 0."
    reponse: vrai
    explication: "Les indices partent de 0."
    phrase: "Compter à partir de 1 : le premier élément a l'indice 0."
  - affirmation: "Vérifier le nombre d'éléments prouve leur contenu."
    reponse: faux
    explication: "Deux listes de même taille peuvent différer."
    phrase: "Vérifier le nombre ne prouve pas le contenu."
---

## Définition

Un **item** est **un élément d'une collection** : une ligne d'un panier, une entrée d'une liste. Un test peut vérifier leur nombre, leur présence ou leur contenu.

## Analogie

Une case cochée sur une liste de courses.

## En pratique

```javascript
test('le panier contient le pain', () => {
  const items = ['lait', 'pain'];
  expect(items).toHaveLength(2);
  expect(items).toContain('pain'); // un élément précis
});
```

## Pièges courants

- Vérifier le nombre d'éléments sans regarder leur contenu.
- Compter à partir de 1 : le premier élément a l'indice 0.

## À retenir

- Un item est un élément d'une collection.
- Vérifier le nombre ne prouve pas le contenu.
