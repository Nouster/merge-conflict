---
mot: ARRAY
titre: "Array (tableau)"
niveau: 1
voir_aussi: [TOEQUAL, TOBE, SIZE]
docs:
  - titre: "MDN – Array"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
defis:
  - affirmation: "`toEqual` compare le contenu."
    reponse: vrai
    explication: "Il compare les éléments un à un."
    phrase: "`toEqual` compare le contenu."
  - affirmation: "`toBe` convient pour comparer deux tableaux distincts au contenu identique."
    reponse: faux
    explication: "`toBe` compare les références."
    phrase: "Utiliser `toBe` pour comparer deux tableaux au contenu identique."
---

## Définition

Un **array** est une **suite ordonnée de valeurs** repérées par un index qui commence à 0. En test, on compare son contenu, pas seulement sa référence.

## Analogie

Une rangée de casiers numérotés, à partir du casier zéro.

## En pratique

```javascript
test('comparer des tableaux', () => {
  const resultat = [3, 1, 2].sort();
  expect(resultat).toEqual([1, 2, 3]); // compare le contenu
  expect(resultat).not.toBe([1, 2, 3]); // références différentes
});
```

## Pièges courants

- Utiliser `toBe` pour comparer deux tableaux au contenu identique.
- Croire que `sort()` renvoie une copie : il modifie le tableau d'origine.

## À retenir

- Le premier index est 0.
- `toEqual` compare le contenu.
