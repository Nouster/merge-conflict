---
mot: LENGTH
titre: "Length"
niveau: 1
voir_aussi: [ARRAY, SIZE, COUNT]
docs:
  - titre: "MDN – Array length"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
defis:
  - affirmation: "Le dernier élément d'un tableau est à l'indice `length - 1`."
    reponse: vrai
    explication: "Le premier est à l'indice 0."
    phrase: "Les indices vont de `0` à `length - 1`."
  - affirmation: "Vérifier le nombre d'éléments suffit à prouver leur contenu."
    reponse: faux
    explication: "Deux mauvais éléments font aussi deux."
    phrase: "Vérifier seulement le nombre sans contrôler le contenu."
---

## Définition

`length` donne **le nombre d'éléments** d'un tableau, ou la taille d'une chaîne. Les tests le vérifient pour s'assurer qu'aucun élément ne manque ni n'est en trop.

## Analogie

Le nombre de wagons d'un train : on les compte, sans regarder ce qu'ils transportent.

## En pratique

```javascript
test('contient deux fruits', () => {
  const fruits = ['pomme', 'kiwi'];
  expect(fruits.length).toBe(2); // nombre d'éléments
  expect(fruits).toHaveLength(2); // même idée, meilleur message d'erreur
});
```

## Pièges courants

- Lire l'indice `length` pour le dernier élément : il est à `length - 1`.
- Vérifier seulement le nombre sans contrôler le contenu.

## À retenir

- Les indices vont de `0` à `length - 1`.
- `toHaveLength` est la façon Jest de le vérifier.
